import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// GET /api/clicks → { github: 42, linkedin: 3, ... } (모든 링크의 클릭 수를 한 번에)
export async function GET() {
  try {
    const collection = await getClicksCollection();
    const ids = links.map((link) => link.id);
    const docs = await collection.find({ _id: { $in: ids } }).toArray();

    const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[GET /api/clicks]", err);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
