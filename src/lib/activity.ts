import { prisma } from "./db";

export async function logActivity(input: {
  userId?: string | null;
  module: string;
  action: string;
  recordId?: string | null;
  description: string;
  ipAddress?: string | null;
}) {
  try {
    await prisma.activityLog.create({
      data: {
        userId: input.userId ?? null,
        module: input.module,
        action: input.action,
        recordId: input.recordId ?? null,
        description: input.description,
        ipAddress: input.ipAddress ?? null,
      },
    });
  } catch (err) {
    console.error("activity log failed", err);
  }
}
