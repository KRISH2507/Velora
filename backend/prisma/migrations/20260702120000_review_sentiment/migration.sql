-- AlterTable
ALTER TABLE "reviews" ADD COLUMN "sentiment" TEXT,
ADD COLUMN "sentimentConfidence" DOUBLE PRECISION,
ADD COLUMN "sentimentTheme" TEXT;
