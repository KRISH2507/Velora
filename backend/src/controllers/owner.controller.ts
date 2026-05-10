import { Response } from 'express';
import prisma from '../prisma/client';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';
import crypto from 'crypto';

export const createManagerInvite = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { email, expiresInDays = 7 } = req.body;

  if (!email) {
    return res.status(400).json(new ApiResponse(400, null, 'Email is required'));
  }

  // Generate a secure random invite code (e.g. VELORA-XYZ123)
  const code = 'VELORA-' + crypto.randomBytes(4).toString('hex').toUpperCase();
  
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + expiresInDays);

  const invite = await prisma.managerInvite.create({
    data: {
      email,
      inviteCode: code,
      expiresAt
    }
  });

  res.status(201).json(new ApiResponse(201, invite, 'Invite created successfully'));
});

export const getManagerInvites = asyncHandler(async (req: AuthRequest, res: Response) => {
  const invites = await prisma.managerInvite.findMany({
    orderBy: { createdAt: 'desc' }
  });

  res.status(200).json(new ApiResponse(200, invites, 'Invites retrieved successfully'));
});
