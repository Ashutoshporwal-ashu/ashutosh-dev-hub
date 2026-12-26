import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { type AssetKind, saveAsset } from "@/services/portfolioService";

const MAX_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const kind = formData.get("kind") as string | null;

    const isProjectImage = kind === "project";
    if (
      !file ||
      !(file instanceof File) ||
      (kind !== "avatar" && kind !== "resume" && !isProjectImage)
    ) {
      return NextResponse.json(
        { error: "Provide a valid file and kind ('avatar', 'resume', or 'project')." },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File size must be 4 MB or smaller." },
        { status: 400 }
      );
    }

    if ((kind === "avatar" || isProjectImage) && !file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Uploaded file must be an image (JPG, PNG, WebP)." },
        { status: 400 }
      );
    }

    if (kind === "resume" && file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Resume must be a PDF file." },
        { status: 400 }
      );
    }

    const assetKey: AssetKind = isProjectImage
      ? `project-${Date.now()}`
      : (kind as "avatar" | "resume");

    const buffer = Buffer.from(await file.arrayBuffer());
    const url = await saveAsset(assetKey, buffer, file.type, file.name);

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/projects");
    revalidatePath("/contact");

    return NextResponse.json({ ok: true, url });
  } catch {
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
