-- Every tenant-owned table gets a NOT NULL "organizationId" with no default,
-- so this migration expects those tables to be empty. Reset dev databases first.

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('OWNER', 'HR_ADMIN', 'MANAGER', 'EMPLOYEE');

-- CreateEnum
CREATE TYPE "LeaveStatus" AS ENUM ('PENDING', 'MANAGER_APPROVED', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "Organization" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Organization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Membership" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'EMPLOYEE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Membership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Invite" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'EMPLOYEE',
    "token" TEXT NOT NULL,
    "invitedById" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "acceptedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Invite_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LeaveStatusChange" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "leaveId" TEXT NOT NULL,
    "fromStatus" "LeaveStatus",
    "toStatus" "LeaveStatus" NOT NULL,
    "changedById" TEXT NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LeaveStatusChange_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "User" DROP COLUMN "role";

-- DropIndex
DROP INDEX "Department_name_key";

-- AlterTable
ALTER TABLE "Leave" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Leave" ALTER COLUMN "status" TYPE "LeaveStatus" USING UPPER("status")::"LeaveStatus";
ALTER TABLE "Leave" ALTER COLUMN "status" SET DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE "Department" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Leave" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Attendance" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Document" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Payslip" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Goal" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Feedback" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Announcement" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "SupportTicket" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "TicketMessage" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "PerformanceMetric" ADD COLUMN "organizationId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Project" ADD COLUMN "organizationId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Organization_slug_key" ON "Organization"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Membership_organizationId_userId_key" ON "Membership"("organizationId", "userId");

-- CreateIndex
CREATE INDEX "Membership_userId_idx" ON "Membership"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Invite_token_key" ON "Invite"("token");

-- CreateIndex
CREATE INDEX "Invite_organizationId_email_idx" ON "Invite"("organizationId", "email");

-- CreateIndex
CREATE UNIQUE INDEX "Department_organizationId_name_key" ON "Department"("organizationId", "name");

-- CreateIndex
CREATE INDEX "Leave_organizationId_status_idx" ON "Leave"("organizationId", "status");

-- CreateIndex
CREATE INDEX "Leave_organizationId_userId_idx" ON "Leave"("organizationId", "userId");

-- CreateIndex
CREATE INDEX "LeaveStatusChange_organizationId_leaveId_idx" ON "LeaveStatusChange"("organizationId", "leaveId");

-- CreateIndex
CREATE INDEX "Attendance_organizationId_userId_date_idx" ON "Attendance"("organizationId", "userId", "date");

-- CreateIndex
CREATE INDEX "Document_organizationId_userId_idx" ON "Document"("organizationId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "Payslip_organizationId_userId_year_month_key" ON "Payslip"("organizationId", "userId", "year", "month");

-- CreateIndex
CREATE INDEX "Payslip_organizationId_year_month_idx" ON "Payslip"("organizationId", "year", "month");

-- CreateIndex
CREATE INDEX "Goal_organizationId_userId_idx" ON "Goal"("organizationId", "userId");

-- CreateIndex
CREATE INDEX "Feedback_organizationId_receiverId_idx" ON "Feedback"("organizationId", "receiverId");

-- CreateIndex
CREATE INDEX "Announcement_organizationId_date_idx" ON "Announcement"("organizationId", "date");

-- CreateIndex
CREATE INDEX "SupportTicket_organizationId_status_idx" ON "SupportTicket"("organizationId", "status");

-- CreateIndex
CREATE INDEX "TicketMessage_organizationId_ticketId_idx" ON "TicketMessage"("organizationId", "ticketId");

-- CreateIndex
CREATE INDEX "PerformanceMetric_organizationId_userId_idx" ON "PerformanceMetric"("organizationId", "userId");

-- CreateIndex
CREATE INDEX "Project_organizationId_idx" ON "Project"("organizationId");

-- AddForeignKey
ALTER TABLE "Membership" ADD CONSTRAINT "Membership_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Membership" ADD CONSTRAINT "Membership_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Invite" ADD CONSTRAINT "Invite_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Invite" ADD CONSTRAINT "Invite_invitedById_fkey" FOREIGN KEY ("invitedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaveStatusChange" ADD CONSTRAINT "LeaveStatusChange_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaveStatusChange" ADD CONSTRAINT "LeaveStatusChange_leaveId_fkey" FOREIGN KEY ("leaveId") REFERENCES "Leave"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeaveStatusChange" ADD CONSTRAINT "LeaveStatusChange_changedById_fkey" FOREIGN KEY ("changedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Department" ADD CONSTRAINT "Department_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Leave" ADD CONSTRAINT "Leave_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attendance" ADD CONSTRAINT "Attendance_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payslip" ADD CONSTRAINT "Payslip_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Goal" ADD CONSTRAINT "Goal_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Feedback" ADD CONSTRAINT "Feedback_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Announcement" ADD CONSTRAINT "Announcement_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SupportTicket" ADD CONSTRAINT "SupportTicket_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TicketMessage" ADD CONSTRAINT "TicketMessage_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PerformanceMetric" ADD CONSTRAINT "PerformanceMetric_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Project" ADD CONSTRAINT "Project_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
