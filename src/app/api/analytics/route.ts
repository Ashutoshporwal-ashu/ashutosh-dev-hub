import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAnalytics, recordPageView } from "@/services/portfolioService";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { path?: string };
    if (body.path) {
      await recordPageView(body.path);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ analytics: await getAnalytics() });
}
