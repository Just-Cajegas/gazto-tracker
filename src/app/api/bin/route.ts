import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth-helper";

export async function GET(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const items = await prisma.binItem.findMany({
    where: { userId },
    orderBy: { deletedAt: "desc" },
  });

  return NextResponse.json(
    items.map((b) => ({
      id: b.id,
      title: b.title,
      category: b.category,
      date: b.date,
      amount: Number(b.amount),
      type: b.type,
      desc: b.description,
      icon: b.icon,
      iconClass: b.iconClass,
      deletedAt: b.deletedAt.toISOString(),
    }))
  );
}

export async function DELETE(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.binItem.deleteMany({ where: { userId } });
  return NextResponse.json({ success: true });
}
