
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Job from "@/models/Job";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

// GET ALL JOBS
export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    const jobs = await Job.find().sort({ createdAt: -1 });

    return NextResponse.json({ success: true, jobs });
  } catch (error) {
    console.error("GET jobs error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}

// ADD NEW JOB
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

    if (
      typeof body.title !== "string" ||
      !body.title.trim() ||
      typeof body.company !== "string" ||
      !body.company.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Job title and company are required" },
        { status: 400 }
      );
    }

    const job = await Job.create({
      title: body.title.trim(),
      company: body.company.trim(),
      location: body.location || "",
      salary: body.salary || "",
      type: body.type || "Full Time",
      category: body.category || "Other",
      description: body.description || "",
      applyLink: body.applyLink || "",
    });

    return NextResponse.json(
      { success: true, job },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST job error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to add job" },
      { status: 500 }
    );
  }
}

// UPDATE JOB
export async function PATCH(request: Request) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    const body = await request.json();

    if (
      !body.id ||
      typeof body.title !== "string" ||
      !body.title.trim() ||
      typeof body.company !== "string" ||
      !body.company.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "ID, title and company are required" },
        { status: 400 }
      );
    }

    const job = await Job.findByIdAndUpdate(
      body.id,
      {
        title: body.title.trim(),
        company: body.company.trim(),
        location: body.location || "",
        salary: body.salary || "",
        type: body.type || "Full Time",
        category: body.category || "Other",
        description: body.description || "",
        applyLink: body.applyLink || "",
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!job) {
      return NextResponse.json(
        { success: false, message: "Job not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, job });
  } catch (error) {
    console.error("PATCH job error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update job" },
      { status: 500 }
    );
  }
}

// DELETE JOB
export async function DELETE(request: Request) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Job ID is required" },
        { status: 400 }
      );
    }

    const job = await Job.findByIdAndDelete(id);

    if (!job) {
      return NextResponse.json(
        { success: false, message: "Job not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Job deleted",
    });
  } catch (error) {
    console.error("DELETE job error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete job" },
      { status: 500 }
    );
  }
}
