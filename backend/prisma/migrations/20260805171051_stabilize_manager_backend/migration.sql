/*
  Warnings:

  - The values [ON_SHIFT] on the enum `ShiftStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [DELAYED_SERVICE] on the enum `TableStatus` will be removed. If these variants are still used in the database, this will fail.

*/

-- CreateEnum
CREATE TYPE "ReservationSource" AS ENUM ('WEB', 'MOBILE', 'PHONE', 'WALK_IN', 'MANAGER');

-- AlterEnum
ALTER TYPE "ReservationStatus" ADD VALUE 'NO_SHOW';

-- AlterEnum - First migrate ShiftStatus (update ON_SHIFT to SCHEDULED temporarily)
BEGIN;
UPDATE shifts SET status = 'SCHEDULED' WHERE status = 'ON_SHIFT';
CREATE TYPE "ShiftStatus_new" AS ENUM ('SCHEDULED', 'CHECKED_IN', 'WORKING', 'ON_BREAK', 'CHECKED_OUT', 'COMPLETED', 'ABSENT', 'LATE');
ALTER TABLE "shifts" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "shifts" ALTER COLUMN "status" TYPE "ShiftStatus_new" USING ("status"::text::"ShiftStatus_new");
ALTER TYPE "ShiftStatus" RENAME TO "ShiftStatus_old";
ALTER TYPE "ShiftStatus_new" RENAME TO "ShiftStatus";
DROP TYPE "ShiftStatus_old";
ALTER TABLE "shifts" ALTER COLUMN "status" SET DEFAULT 'SCHEDULED';
COMMIT;

-- AlterEnum - Now migrate TableStatus (update DELAYED_SERVICE to AVAILABLE temporarily)
BEGIN;
UPDATE tables SET status = 'AVAILABLE' WHERE status = 'DELAYED_SERVICE';
CREATE TYPE "TableStatus_new" AS ENUM ('AVAILABLE', 'RESERVED', 'SEATED', 'ORDERING', 'DINING', 'DESSERT', 'COMPLETED', 'CLEANING', 'OUT_OF_SERVICE');
ALTER TABLE "tables" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "tables" ALTER COLUMN "status" TYPE "TableStatus_new" USING ("status"::text::"TableStatus_new");
ALTER TYPE "TableStatus" RENAME TO "TableStatus_old";
ALTER TYPE "TableStatus_new" RENAME TO "TableStatus";
DROP TYPE "TableStatus_old";
ALTER TABLE "tables" ALTER COLUMN "status" SET DEFAULT 'AVAILABLE';
COMMIT;

-- AlterTable
ALTER TABLE "reservations" ADD COLUMN     "arrivalTime" TIMESTAMP(3),
ADD COLUMN     "managerNotes" TEXT,
ADD COLUMN     "reservationSource" "ReservationSource" NOT NULL DEFAULT 'MANAGER';
