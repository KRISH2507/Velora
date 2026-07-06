import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { ApiResponse } from '../utils/apiResponse';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json(new ApiResponse(401, null, 'Unauthorized - No token provided'));
  }

  try {
    const decoded = verifyToken(token) as any;
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json(new ApiResponse(401, null, 'Unauthorized - Invalid token'));
  }
};

export const requireOwner = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'OWNER') {
    return res.status(403).json(new ApiResponse(403, null, 'Forbidden - Owner access required'));
  }
  next();
};

export const requireManager = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'MANAGER' && req.user?.role !== 'OWNER') {
    return res.status(403).json(new ApiResponse(403, null, 'Forbidden - Manager access required'));
  }
  next();
};

export const requireCustomer = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'CUSTOMER') {
    return res.status(403).json(new ApiResponse(403, null, 'Forbidden - Customer access required'));
  }
  next();
};
