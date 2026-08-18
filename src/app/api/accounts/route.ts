import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserId } from "@/lib/auth-helper";

export async function GET(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const accounts = await prisma.account.findMany({ where: { userId } });

  return NextResponse.json(
    accounts.map((a) => ({
      id: a.id,
      name: a.name,
      type: a.type,
      balance: Number(a.balance),
      group: a.groupName,
      archived: a.archived,
    }))
  );
}

export async function POST(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();

    const account = await prisma.account.create({
      data: {
        userId,
        name: body.name,
        type: body.type,
        balance: body.balance,
        groupName: body.group,
        archived: false,
      },
    });

    return NextResponse.json({
      id: account.id,
      name: account.name,
      type: account.type,
      balance: Number(account.balance),
      group: account.groupName,
      archived: account.archived,
    });
  } catch (error) {
    console.error("Add account error:", error);
    return NextResponse.json({ error: "Failed to add account" }, { status: 500 });
  }
}
