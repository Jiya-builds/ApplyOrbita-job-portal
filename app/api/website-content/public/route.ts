
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import WebsiteContent from "@/models/WebsiteContent";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await dbConnect();

    const content = await WebsiteContent.findOne();

    return NextResponse.json({
      success: true,
      content: content || {},
    });
  } catch (error) {
    console.error("Public website content error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch website content" },
      { status: 500 }
    );
  }
}
