import { Request, Response } from 'express';
import { tableService } from '../services/table.service';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse, ApiError } from '../utils/apiResponse';

export const getAllTables = asyncHandler(async (req: Request, res: Response) => {
  const tables = await tableService.getAllTables();
  res.status(200).json(new ApiResponse(200, tables, 'Tables retrieved successfully'));
});

export const getTableById = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id as string;
  const table = await tableService.getTableById(id);
  if (!table) {
    throw new ApiError(404, 'Table not found');
  }
  res.status(200).json(new ApiResponse(200, table, 'Table retrieved successfully'));
});

export const createTable = asyncHandler(async (req: Request, res: Response) => {
  const table = await tableService.createTable(req.body);
  res.status(201).json(new ApiResponse(201, table, 'Table created successfully'));
});

export const updateTable = asyncHandler(async (req: Request, res: Response) => {
  const table = await tableService.updateTable(req.params.id as string, req.body);
  res.status(200).json(new ApiResponse(200, table, 'Table updated successfully'));
});

export const deleteTable = asyncHandler(async (req: Request, res: Response) => {
  await tableService.deleteTable(req.params.id as string);
  res.status(200).json(new ApiResponse(200, null, 'Table deleted successfully'));
});
