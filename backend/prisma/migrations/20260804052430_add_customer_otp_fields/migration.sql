-- AlterTable
ALTER TABLE "users" ADD COLUMN     "otpAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "otpCode" TEXT,
ADD COLUMN     "otpExpiresAt" TIMESTAMP(3),
ADD COLUMN     "otpLockedUntil" TIMESTAMP(3),
ADD COLUMN     "rememberMe" BOOLEAN NOT NULL DEFAULT false;
