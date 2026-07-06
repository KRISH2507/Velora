import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import * as alertsService from '../services/alerts.service';

export const getOperationalAlerts = asyncHandler(async (_req: Request, res: Response) => {
  const data = await alertsService.getOperationalAlerts();
  res.status(200).json(new ApiResponse(200, data, 'Operational alerts retrieved'));
});
