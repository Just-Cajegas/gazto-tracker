import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth-helper";
import { CATEGORY_COLORS } from "@/lib/constants";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const transactionId = parseInt(id);
  const body = await req.json();

  const updated = await prisma.transaction.update({
    where: { id: transactionId },
    data: {
      ...(body.title && { title: body.title }),
      ...(body.amount && { amount: body.amount }),
      ...(body.date && { date: body.date }),
      ...(body.desc !== undefined && { description: body.desc }),
      ...(body.category && {
        category: body.category,
        icon: body.category,
        iconClass: CATEGORY_COLORS[body.category] ?? "bg-blue-100"
      }),
    },
  });

  return NextResponse.json({
    id: updated.id,
    title: updated.title,
    category: updated.category,
    date: updated.date,
    amount: Number(updated.amount),
    type: updated.type,
    desc: updated.description,
    icon: updated.icon,
    iconClass: updated.iconClass,
  });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const transactionId = parseInt(id);

  // Find the transaction first
  const tx = await prisma.transaction.findUnique({ where: { id: transactionId } });
  if (!tx) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Move to bin
  const binItem = await prisma.binItem.create({
    data: {
      userId,
      title: tx.title,
      category: tx.category,
      date: tx.date,
      amount: tx.amount,
      type: tx.type,
      description: tx.description,
      icon: tx.icon,
      iconClass: tx.iconClass,
    },
  });

  // Delete original
  await prisma.transaction.delete({ where: { id: transactionId } });

  return NextResponse.json({
    id: binItem.id,
    title: binItem.title,
    category: binItem.category,
    date: binItem.date,
    amount: Number(binItem.amount),
    type: binItem.type,
    desc: binItem.description,
    icon: binItem.icon,
    iconClass: binItem.iconClass,
    deletedAt: binItem.deletedAt.toISOString(),
  });
}
