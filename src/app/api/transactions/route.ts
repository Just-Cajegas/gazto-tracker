import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth-helper";
import { CATEGORY_COLORS } from "@/lib/constants";

export async function GET(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const transactions = await prisma.transaction.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(
    transactions.map((t) => ({
      id: t.id,
      title: t.title,
      category: t.category,
      date: t.date,
      amount: Number(t.amount),
      type: t.type,
      desc: t.description,
      icon: t.icon,
      iconClass: t.iconClass,
    }))
  );
}

export async function POST(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const iconClass = CATEGORY_COLORS[body.category] ?? "bg-blue-100";

    const tx = await prisma.transaction.create({
      data: {
        userId,
        title: body.title,
        category: body.category,
        date: body.date,
        amount: body.amount,
        type: body.type,
        description: body.desc ?? "",
        icon: body.category,
        iconClass,
      },
    });

    // Return desc (not description) so frontend gets the right field name
    return NextResponse.json({
      id: tx.id,
      title: tx.title,
      category: tx.category,
      date: tx.date,
      amount: Number(tx.amount),
      type: tx.type,
      desc: tx.description,   // ← map description → desc in response
      icon: tx.icon,
      iconClass: tx.iconClass,
    });
  } catch (error) {
    console.error("Add transaction error:", error);
    return NextResponse.json({ error: "Failed to add transaction" }, { status: 500 });
  }
}