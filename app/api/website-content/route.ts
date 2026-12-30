
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import WebsiteContent from "@/models/WebsiteContent";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

// GET WEBSITE CONTENT
export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    let content = await WebsiteContent.findOne();

    if (!content) {
      content = await WebsiteContent.create({});
    }

    return NextResponse.json({
      success: true,
      content,
    });
  } catch (error) {
    console.error("GET website content error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch website content" },
      { status: 500 }
    );
  }
}

// SAVE OR UPDATE WEBSITE CONTENT
export async function POST(request: Request) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    const body = await request.json();

    const allowedFields = [
      "bannerTitle",
      "bannerSubtitle",
      "bannerImage",
      "aboutTitle",
      "aboutDescription",
      "mission",
      "vision",
      "coreValues",
      "pricing",
    ];

    const updates: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(body, field)) {
        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, message: "No content provided" },
        { status: 400 }
      );
    }

    const content = await WebsiteContent.findOneAndUpdate(
      {},
      { $set: updates },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return NextResponse.json({
      success: true,
      message: "Website content saved successfully",
      content,
    });
  } catch (error) {
    console.error("SAVE website content error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to save website content" },
      { status: 500 }
    );
  }
}
