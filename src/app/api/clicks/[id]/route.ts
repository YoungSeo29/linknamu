import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// POST /api/clicks/:id → 해당 링크 클릭 수 +1, { id, count } 반환
export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const { id } = params;

  // profile.ts에 등록된 링크만 집계해 아무 id나 DB에 쌓이지 않게 합니다.
  if (!links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "존재하지 않는 링크입니다." }, { status: 404 });
  }

  try {
    const collection = await getClicksCollection();
    const doc = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (err) {
    console.error(`[POST /api/clicks/${id}]`, err);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
