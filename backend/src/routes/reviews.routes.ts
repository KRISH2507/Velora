import { Router, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import { asyncHandler } from '../utils/asyncHandler';
import { createReview } from '../services/review.service';
import { ApiResponse } from '../utils/apiResponse';

const router = Router();

const publicReviewLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // 5 requests per IP per hour
  message: 'Too many reviews submitted from this IP, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

router.post(
  '/public',
  publicReviewLimiter,
  asyncHandler(async (req: Request, res: Response) => {
    const { guestName, rating, comment } = req.body;

    // Validation
    if (!guestName || typeof guestName !== 'string' || guestName.trim().length === 0) {
      return res.status(400).json(new ApiResponse(400, null, 'Guest name is required'));
    }

    if (!rating || typeof rating !== 'number' || rating < 1 || rating > 5) {
      return res.status(400).json(new ApiResponse(400, null, 'Rating must be between 1 and 5'));
    }

    if (!comment || typeof comment !== 'string' || comment.trim().length < 10) {
      return res
        .status(400)
        .json(new ApiResponse(400, null, 'Comment is required and must be at least 10 characters'));
    }

    // Create review using existing service (includes sentiment classification)
    const review = await createReview({
      guest_name: guestName.trim(),
      rating,
      comment: comment.trim(),
      platform: 'mobile-app',
    });

    return res.status(201).json(new ApiResponse(201, review, 'Review submitted successfully'));
  })
);

export default router;
