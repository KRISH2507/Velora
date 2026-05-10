import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import * as serviceService from '../services/service.service';

export const getLiveService = asyncHandler(async (req: Request, res: Response) => {
  const data = await serviceService.getLiveServiceState();
  res.status(200).json(new ApiResponse(200, data, 'Live service state retrieved successfully'));
});

export const updateTableStatus = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  const table = await serviceService.updateTableDiningStatus(id, status);
  res.status(200).json(new ApiResponse(200, table, 'Table status updated successfully'));
});

export const getServiceTimeline = asyncHandler(async (req: Request, res: Response) => {
  const events = await serviceService.getRecentServiceEvents();
  res.status(200).json(new ApiResponse(200, events, 'Service timeline retrieved successfully'));
});
