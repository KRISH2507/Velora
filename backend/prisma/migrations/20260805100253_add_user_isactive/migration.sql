/*
  Warnings:

  - You are about to drop the column `imageUrl` on the `menu_items` table. All the data in the column will be lost.
  - You are about to drop the column `isSoldOut` on the `menu_items` table. All the data in the column will be lost.
  - You are about to drop the column `noShow` on the `reservations` table. All the data in the column will be lost.
  - You are about to drop the column `suspended` on the `users` table. All the data in the column will be lost.
  - You are about to drop the `notifications` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `refund_requests` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `restaurant_settings` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "notifications_userId_fkey";

-- DropForeignKey
ALTER TABLE "refund_requests" DROP CONSTRAINT "refund_requests_customerId_fkey";

-- DropForeignKey
ALTER TABLE "refund_requests" DROP CONSTRAINT "refund_requests_reservationId_fkey";

-- AlterTable
ALTER TABLE "menu_items" DROP COLUMN "imageUrl",
DROP COLUMN "isSoldOut";

-- AlterTable
ALTER TABLE "reservations" DROP COLUMN "noShow";

-- AlterTable
ALTER TABLE "users" DROP COLUMN "suspended",
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- DropTable
DROP TABLE "notifications";

-- DropTable
DROP TABLE "refund_requests";

-- DropTable
DROP TABLE "restaurant_settings";

-- DropEnum
DROP TYPE "NotificationType";

-- DropEnum
DROP TYPE "RefundRequestStatus";
