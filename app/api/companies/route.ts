
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Company from "@/models/Company";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();
    const companies = await Company.find().sort({ createdAt: -1 });

    return NextResponse.json({ success: true, companies });
  } catch (error) {
    console.error("GET companies error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch companies" },
      { status: 500 }
    );
  }
}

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

    if (!body.name?.trim()) {
      return NextResponse.json(
        { success: false, message: "Company name is required" },
        { status: 400 }
      );
    }

    const company = await Company.create({
      name: body.name.trim(),
      logo: body.logo || "",
      description: body.description || "",
      website: body.website || "",
      location: body.location || "",
    });

    return NextResponse.json({ success: true, company }, { status: 201 });
  } catch (error) {
    console.error("POST companies error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to add company" },
      { status: 500 }
    );
  }
}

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

    if (!body.id || !body.name?.trim()) {
      return NextResponse.json(
        { success: false, message: "ID and company name are required" },
        { status: 400 }
      );
    }

    const company = await Company.findByIdAndUpdate(
      body.id,
      {
        name: body.name.trim(),
        logo: body.logo || "",
        description: body.description || "",
        website: body.website || "",
        location: body.location || "",
      },
      { new: true, runValidators: true }
    );

    if (!company) {
      return NextResponse.json(
        { success: false, message: "Company not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, company });
  } catch (error) {
    console.error("PATCH companies error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update company" },
      { status: 500 }
    );
  }
}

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
        { success: false, message: "Company ID is required" },
        { status: 400 }
      );
    }

    const company = await Company.findByIdAndDelete(id);

    if (!company) {
      return NextResponse.json(
        { success: false, message: "Company not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: "Company deleted" });
  } catch (error) {
    console.error("DELETE companies error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to delete company" },
      { status: 500 }
    );
  }
}
