import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';
import * as staffService from '../services/staff.service';
import { ShiftStatus } from '@prisma/client';

export const listStaff = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const staff = await staffService.getAllStaff();
  res.status(200).json(new ApiResponse(200, staff, 'Staff retrieved'));
});

export const listShiftsTonight = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const data = await staffService.getAllStaff();
  res.status(200).json(new ApiResponse(200, data, 'Staff shifts retrieved'));
});

export const createShift = asyncHandler(async (req: AuthRequest, res: Response) => {
  const shift = await staffService.createShift(req.body);
  res.status(201).json(new ApiResponse(201, shift, 'Shift created'));
});

export const updateShiftStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { status } = req.body;
  const shift = await staffService.updateShiftStatus(
    req.params.id as string,
    status as ShiftStatus
  );
  res.status(200).json(new ApiResponse(200, shift, 'Shift updated'));
});

export const checkIn = asyncHandler(async (req: AuthRequest, res: Response) => {
  const shift = await staffService.checkInShift(req.params.id as string);
  res.status(200).json(new ApiResponse(200, shift, 'Checked in'));
});
