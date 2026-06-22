/*
  Warnings:

  - A unique constraint covering the columns `[companyLevel]` on the table `Level` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Level_companyLevel_key" ON "Level"("companyLevel");
