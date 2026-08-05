import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../prisma/client';
import { generateToken } from '../utils/jwt';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid credentials'));
  }

  if (!user.isActive) {
    return res.status(403).json(new ApiResponse(403, null, 'Account has been deactivated'));
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid credentials'));
  }

  const token = generateToken({ id: user.id, role: user.role });
  const { password: _, ...userWithoutPassword } = user;

  res.status(200).json(new ApiResponse(200, { user: userWithoutPassword, token }, 'Logged in successfully'));
});

export const registerManager = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password, inviteCode } = req.body;

  if (!inviteCode) {
    return res.status(400).json(new ApiResponse(400, null, 'Invite code is required'));
  }

  const invite = await prisma.managerInvite.findUnique({ where: { inviteCode } });

  if (!invite) {
    return res.status(400).json(new ApiResponse(400, null, 'Invalid invite code'));
  }
  if (invite.isUsed) {
    return res.status(400).json(new ApiResponse(400, null, 'Invite code has already been used'));
  }
  if (invite.expiresAt < new Date()) {
    return res.status(400).json(new ApiResponse(400, null, 'Invite code has expired'));
  }
  if (invite.email !== email) {
    return res.status(400).json(new ApiResponse(400, null, 'Email does not match the invite'));
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return res.status(400).json(new ApiResponse(400, null, 'Email is already registered'));
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const manager = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: 'MANAGER'
    }
  });

  await prisma.managerInvite.update({
    where: { id: invite.id },
    data: { isUsed: true }
  });

  const { password: _, ...userWithoutPassword } = manager;
  const token = generateToken({ id: manager.id, role: manager.role });

  res.status(201).json(new ApiResponse(201, { user: userWithoutPassword, token }, 'Manager registered successfully'));
});

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json(new ApiResponse(401, null, 'Unauthorized'));

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return res.status(404).json(new ApiResponse(404, null, 'User not found'));

  const { password: _, ...userWithoutPassword } = user;
  res.status(200).json(new ApiResponse(200, userWithoutPassword, 'User retrieved successfully'));
});

export const updateProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json(new ApiResponse(401, null, 'Unauthorized'));

  const { name, email } = req.body;
  if (!name && !email) {
    return res.status(400).json(new ApiResponse(400, null, 'Nothing to update'));
  }

  if (email) {
    const existing = await prisma.user.findFirst({
      where: { email, id: { not: userId } },
    });
    if (existing) {
      return res.status(400).json(new ApiResponse(400, null, 'Email already in use'));
    }
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: { ...(name && { name }), ...(email && { email }) },
  });

  const { password: _, ...userWithoutPassword } = user;
  res.status(200).json(new ApiResponse(200, userWithoutPassword, 'Profile updated'));
});

export const updatePassword = asyncHandler(async (req: AuthRequest, res: Response) => {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json(new ApiResponse(401, null, 'Unauthorized'));

  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword || newPassword.length < 6) {
    return res.status(400).json(new ApiResponse(400, null, 'Valid current and new password required'));
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return res.status(404).json(new ApiResponse(404, null, 'User not found'));

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) {
    return res.status(401).json(new ApiResponse(401, null, 'Current password is incorrect'));
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({
    where: { id: userId },
    data: { password: hashedPassword },
  });

  res.status(200).json(new ApiResponse(200, null, 'Password updated successfully'));
});

export const registerCustomer = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json(new ApiResponse(400, null, 'Name, email, and password are required'));
  }

  if (password.length < 6) {
    return res.status(400).json(new ApiResponse(400, null, 'Password must be at least 6 characters'));
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return res.status(400).json(new ApiResponse(400, null, 'Email is already registered'));
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const customer = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: 'CUSTOMER'
    }
  });

  const { password: _, ...userWithoutPassword } = customer;
  const token = generateToken({ id: customer.id, role: customer.role });

  res.status(201).json(new ApiResponse(201, { user: userWithoutPassword, token }, 'Customer registered successfully'));
});

export const loginCustomer = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json(new ApiResponse(400, null, 'Email and password are required'));
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid credentials'));
  }

  if (user.role !== 'CUSTOMER') {
    return res.status(403).json(new ApiResponse(403, null, 'Customer access required'));
  }

  if (!user.isActive) {
    return res.status(403).json(new ApiResponse(403, null, 'Account has been deactivated'));
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid credentials'));
  }

  const token = generateToken({ id: user.id, role: user.role });
  const { password: _, ...userWithoutPassword } = user;

  res.status(200).json(new ApiResponse(200, { user: userWithoutPassword, token }, 'Logged in successfully'));
});
