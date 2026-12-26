import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { type AssetKind, getAsset } from "@/services/portfolioService";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ kind: string }> }
) {
  const { kind } = await params;
  const isValidKind =
    kind === "avatar" ||
    kind === "resume" ||
    /^project-[a-zA-Z0-9_-]+$/.test(kind);

  if (!isValidKind) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const asset = await getAsset(kind as AssetKind);
  if (asset) {
    return new NextResponse(new Uint8Array(asset.data), {
      status: 200,
      headers: {
        "Content-Type": asset.contentType,
        "Content-Disposition":
          kind === "resume"
            ? `inline; filename="${asset.filename || "resume.pdf"}"`
            : "inline",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  // Fallback to default static files in public/
  const fallbackPath =
    kind === "avatar"
      ? path.join(process.cwd(), "public", "images", "avatar.jpg")
      : path.join(process.cwd(), "public", "resume.pdf");

  if (!fs.existsSync(fallbackPath)) {
    return NextResponse.json({ error: "Asset not found" }, { status: 404 });
  }

  const data = fs.readFileSync(fallbackPath);
  return new NextResponse(new Uint8Array(data), {
    status: 200,
    headers: {
      "Content-Type": kind === "avatar" ? "image/jpeg" : "application/pdf",
      "Content-Disposition":
        kind === "resume" ? 'inline; filename="resume.pdf"' : "inline",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
