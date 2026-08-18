import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth-helper";
import { CATEGORY_COLORS } from "@/lib/constants";

// POST /api/bin/[id]/restore — restore item back to transactions
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const itemId = parseInt(id);
  const item = await prisma.binItem.findUnique({ where: { id: itemId } });
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const iconClass = CATEGORY_COLORS[item.category] ?? "bg-blue-100";

  // Re-insert into transactions
  const tx = await prisma.transaction.create({
    data: {
      userId,
      title: item.title,
      category: item.category,
      date: item.date,
      amount: item.amount,
      type: item.type,
      description: item.description,
      icon: item.icon,
      iconClass,
    },
  });

  // Remove from bin
  await prisma.binItem.delete({ where: { id: itemId } });

  return NextResponse.json({
    id: tx.id,
    title: tx.title,
    category: tx.category,
    date: tx.date,
    amount: Number(tx.amount),
    type: tx.type,
    desc: tx.description,
    icon: tx.icon,
    iconClass: tx.iconClass,
  });
}

// DELETE /api/bin/[id] — permanently delete one item
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const itemId = parseInt(id);
  await prisma.binItem.delete({ where: { id: itemId } });
  return NextResponse.json({ success: true });
}
