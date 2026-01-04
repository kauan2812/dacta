/*
  Warnings:

  - Made the column `meetingRoomId` on table `bookings` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "bookings" DROP CONSTRAINT "bookings_meetingRoomId_fkey";

-- AlterTable
ALTER TABLE "bookings" ALTER COLUMN "meetingRoomId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_meetingRoomId_fkey" FOREIGN KEY ("meetingRoomId") REFERENCES "meeting_rooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
