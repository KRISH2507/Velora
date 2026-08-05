import { Response } from 'express';
import prisma from '../prisma/client';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';
import crypto from 'crypto';
import * as ownerAnalytics from '../services/owner-analytics.service';
import * as staffService from '../services/staff.service';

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

export const revokeManagerInvite = asyncHandler(async (req: AuthRequest, res: Response) => {
  const id = req.params.id as string;
  const invite = await prisma.managerInvite.findUnique({ where: { id } });
  if (!invite) {
    return res.status(404).json(new ApiResponse(404, null, 'Invite not found'));
  }
  if (invite.isUsed) {
    return res.status(400).json(new ApiResponse(400, null, 'Cannot revoke a used invite'));
  }
  await prisma.managerInvite.delete({ where: { id } });
  res.status(200).json(new ApiResponse(200, null, 'Invite revoked'));
});

export const getManagers = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const managers = await prisma.user.findMany({
    where: { role: 'MANAGER' },
    select: { id: true, name: true, email: true, isActive: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
  });
  res.status(200).json(new ApiResponse(200, managers, 'Managers retrieved'));
});

export const deactivateManager = asyncHandler(async (req: AuthRequest, res: Response) => {
  const id = req.params.id as string;
  
  const manager = await prisma.user.findUnique({ where: { id } });
  if (!manager) {
    return res.status(404).json(new ApiResponse(404, null, 'Manager not found'));
  }
  
  if (manager.role !== 'MANAGER') {
    return res.status(400).json(new ApiResponse(400, null, 'User is not a manager'));
  }
  
  await prisma.user.update({
    where: { id },
    data: { isActive: false },
  });
  
  res.status(200).json(new ApiResponse(200, null, 'Manager deactivated successfully'));
});

export const getOverview = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const data = await ownerAnalytics.getOwnerOverview();
  res.status(200).json(new ApiResponse(200, data, 'Overview retrieved'));
});

export const getSatisfaction = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const data = await ownerAnalytics.getOwnerSatisfaction();
  res.status(200).json(new ApiResponse(200, data, 'Satisfaction data retrieved'));
});

export const getSatisfactionInsight = asyncHandler(async (_req: AuthRequest, res: Response) => {
  try {
    const data = await ownerAnalytics.getGroundedInsight();
    res.status(200).json(new ApiResponse(200, data, 'Insight retrieved'));
  } catch {
    res.status(200).json(
      new ApiResponse(
        200,
        {
          summary: 'Insight unavailable — unable to generate summary at this time.',
          basedOnReviewCount: 0,
          generatedAt: new Date().toISOString(),
        },
        'Insight fallback'
      )
    );
  }
});

export const getAnalytics = asyncHandler(async (req: AuthRequest, res: Response) => {
  const range = (req.query.range as string) || '1M';
  const data = await ownerAnalytics.getOwnerAnalytics(range);
  res.status(200).json(new ApiResponse(200, data, 'Analytics retrieved'));
});

export const getOwnerStaff = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const data = await staffService.getStaffLaborSummary();
  res.status(200).json(new ApiResponse(200, data, 'Staff labor data retrieved'));
});
