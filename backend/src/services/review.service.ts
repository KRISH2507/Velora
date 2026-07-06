import prisma from '../prisma/client';
import { callGemini, GeminiError } from './ai.service';

const SENTIMENT_SYSTEM_PROMPT = `You classify restaurant guest reviews. Return JSON only with this exact shape:
{ "sentiment": "positive" | "neutral" | "negative", "confidence": <number 0.0-1.0>, "theme": "<max 4 words>" }`;

type SentimentResult = {
  sentiment: 'positive' | 'neutral' | 'negative';
  confidence: number;
  theme: string;
};

function parseSentimentResult(raw: unknown): SentimentResult | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const sentiment = obj.sentiment;
  if (sentiment !== 'positive' && sentiment !== 'neutral' && sentiment !== 'negative') {
    return null;
  }
  const confidence =
    typeof obj.confidence === 'number' && obj.confidence >= 0 && obj.confidence <= 1
      ? obj.confidence
      : null;
  const theme = typeof obj.theme === 'string' ? obj.theme.trim().slice(0, 40) : null;
  if (confidence === null || !theme) return null;
  return { sentiment, confidence, theme };
}

export async function classifyReviewSentiment(
  comment: string,
  rating: number
): Promise<SentimentResult | null> {
  try {
    const raw = await callGemini(
      SENTIMENT_SYSTEM_PROMPT,
      `Rating: ${rating}/5\nReview: ${comment}`
    );
    return parseSentimentResult(raw);
  } catch (err) {
    if (err instanceof GeminiError) return null;
    return null;
  }
}

export async function createReview(data: {
  guest_name: string;
  rating: number;
  comment: string;
  platform: string;
  category?: string | null;
  responded?: boolean;
  created_at?: Date;
}) {
  const classification = await classifyReviewSentiment(data.comment, data.rating);

  return prisma.review.create({
    data: {
      guest_name: data.guest_name,
      rating: data.rating,
      comment: data.comment,
      platform: data.platform,
      category: data.category ?? null,
      responded: data.responded ?? false,
      created_at: data.created_at,
      sentiment: classification?.sentiment ?? null,
      sentimentConfidence: classification?.confidence ?? null,
      sentimentTheme: classification?.theme ?? null,
    },
  });
}

export async function backfillReviewSentiment(reviewId: string) {
  const review = await prisma.review.findUnique({ where: { id: reviewId } });
  if (!review) return null;
  if (review.sentiment) return review;

  const classification = await classifyReviewSentiment(review.comment, review.rating);
  if (!classification) return review;

  return prisma.review.update({
    where: { id: reviewId },
    data: {
      sentiment: classification.sentiment,
      sentimentConfidence: classification.confidence,
      sentimentTheme: classification.theme,
    },
  });
}
