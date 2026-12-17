/*
  Warnings:

  - You are about to drop the `CashEntry` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "CashEntry";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "DailyEntry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "entryDate" DATETIME NOT NULL,
    "type" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "personName" TEXT,
    "cardNumber" TEXT,
    "paymentMethod" TEXT NOT NULL DEFAULT 'CASH',
    "notes" TEXT,
    "createdById" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "DailyEntry_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "DailyEntry_entryDate_idx" ON "DailyEntry"("entryDate");

-- CreateIndex
CREATE INDEX "DailyEntry_type_idx" ON "DailyEntry"("type");

-- CreateIndex
CREATE INDEX "DailyEntry_cardNumber_idx" ON "DailyEntry"("cardNumber");
