import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../prisma/client';
import { generateToken } from '../utils/jwt';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';

// Internal/Setup endpoint just to create the first owner. Can be protected/removed in prod.
export const setupOwner = asyncHandler(async (req: Request, res: Response) => {
  const existingOwner = await prisma.user.findFirst({ where: { role: 'OWNER' } });
  
  if (existingOwner) {
    return res.status(400).json(new ApiResponse(400, null, 'An OWNER account already exists.'));
  }

  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const owner = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: 'OWNER'
    }
  });

  const { password: _, ...userWithoutPassword } = owner;
  res.status(201).json(new ApiResponse(201, userWithoutPassword, 'Owner created successfully.'));
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid credentials'));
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
