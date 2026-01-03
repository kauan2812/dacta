/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `meeting_rooms` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "meeting_rooms_name_key" ON "meeting_rooms"("name");
