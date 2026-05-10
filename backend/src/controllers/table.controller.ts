import { Request, Response } from 'express';
import { tableService } from '../services/table.service';
import { asyncHandler } from '../utils/asyncHandler';
import { formatResponse, ApiError } from '../utils/apiResponse';

export const getAllTables = asyncHandler(async (req: Request, res: Response) => {
  const tables = await tableService.getAllTables();
  res.status(200).json(formatResponse('Tables retrieved successfully', tables));
});

export const getTableById = asyncHandler(async (req: Request, res: Response) => {
  const table = await tableService.getTableById(req.params.id);
  if (!table) {
    throw new ApiError(404, 'Table not found');
  }
  res.status(200).json(formatResponse('Table retrieved successfully', table));
});

export const createTable = asyncHandler(async (req: Request, res: Response) => {
  const table = await tableService.createTable(req.body);
  res.status(201).json(formatResponse('Table created successfully', table));
});

export const updateTable = asyncHandler(async (req: Request, res: Response) => {
  const table = await tableService.updateTable(req.params.id, req.body);
  res.status(200).json(formatResponse('Table updated successfully', table));
});

export const deleteTable = asyncHandler(async (req: Request, res: Response) => {
  await tableService.deleteTable(req.params.id);
  res.status(200).json(formatResponse('Table deleted successfully'));
});