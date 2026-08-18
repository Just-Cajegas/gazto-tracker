import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth-helper";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const accountId = parseInt(id);
  const body = await req.json();

  const updated = await prisma.account.update({
    where: { id: accountId },
    data: {
      ...(body.name !== undefined && { name: body.name }),
      ...(body.balance !== undefined && { balance: body.balance }),
      ...(body.type !== undefined && { type: body.type }),
      ...(body.group !== undefined && { groupName: body.group }),
      ...(body.archived !== undefined && { archived: body.archived }),
    },
  });

  return NextResponse.json({
    id: updated.id,
    name: updated.name,
    type: updated.type,
    balance: Number(updated.balance),
    group: updated.groupName,
    archived: updated.archived,
  });
}
