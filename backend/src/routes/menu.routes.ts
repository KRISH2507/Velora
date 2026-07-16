import { Router, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import { asyncHandler } from '../utils/asyncHandler';
import { MenuService } from '../services/menu.service';
import { ApiResponse } from '../utils/apiResponse';
import { requireAuth, requireManager } from '../middleware/auth';

const router = Router();
const menuService = new MenuService();

const publicMenuLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 30, // 30 requests per IP per hour (menu is read-only, higher limit)
  message: 'Too many menu requests from this IP, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// GET /api/menu/public - Get available menu items (no auth)
router.get(
  '/public',
  publicMenuLimiter,
  asyncHandler(async (req: Request, res: Response) => {
    const items = await menuService.getAvailableItems();
    return res.status(200).json(new ApiResponse(200, items, 'Menu items retrieved successfully'));
  })
);

// Manager routes (require auth + manager role)
router.use(requireAuth, requireManager);

// GET /api/menu - Get all menu items (manager only)
router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const items = await menuService.getAllItems();
    return res.status(200).json(new ApiResponse(200, items, 'Menu items retrieved successfully'));
  })
);

// PATCH /api/menu/:id/availability - Toggle availability (manager only)
router.patch(
  '/:id/availability',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { isAvailable } = req.body;

    if (typeof id !== 'string') {
      return res.status(400).json(new ApiResponse(400, null, 'Invalid menu item ID'));
    }

    if (typeof isAvailable !== 'boolean') {
      return res.status(400).json(new ApiResponse(400, null, 'isAvailable must be a boolean'));
    }

    const item = await menuService.updateAvailability(id, isAvailable);
    return res.status(200).json(new ApiResponse(200, item, 'Menu item availability updated'));
  })
);

export default router;
