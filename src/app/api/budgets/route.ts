import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth-helper";

export async function GET(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const budgets = await prisma.budget.findMany({ where: { userId } });

  return NextResponse.json(
    budgets.map((b) => ({
      category: b.category,
      limit: Number(b.budgetLimit),
    }))
  );
}

export async function POST(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();

    // Upsert — update if exists, create if not
    const budget = await prisma.budget.upsert({
      where: { userId_category: { userId, category: body.category } },
      update: { budgetLimit: body.limit },
      create: { userId, category: body.category, budgetLimit: body.limit },
    });

    return NextResponse.json({
      category: budget.category,
      limit: Number(budget.budgetLimit),
    });
  } catch (error) {
    console.error("Upsert budget error:", error);
    return NextResponse.json({ error: "Failed to save budget" }, { status: 500 });
  }
}

// DELETE /api/budgets?category=Food
export async function DELETE(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const category = req.nextUrl.searchParams.get("category");
  if (!category) return NextResponse.json({ error: "Category required" }, { status: 400 });

  await prisma.budget.deleteMany({ where: { userId, category } });

  return NextResponse.json({ success: true });
}
