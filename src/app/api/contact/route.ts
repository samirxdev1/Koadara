import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Create the Supabase client lazily so the build never fails when
 * environment variables are absent (local dev / preview).
 */
function getSupabaseClient() {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  if (!url || !serviceKey) return null;

  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function clean(value: unknown, max = 5000): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  try {
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { success: false, message: "Malformed request body" },
        { status: 400 }
      );
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 200).toLowerCase();
    const projectType = clean(body.projectType, 120) || "General enquiry";
    const message = clean(body.message, 5000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();

    // Dev / preview mode: accept the submission without persistence.
    if (!supabase) {
      console.warn(
        "Supabase credentials not configured — acknowledging contact submission in dev mode."
      );
      return NextResponse.json({
        success: true,
        message: "Message received (dev mode)",
      });
    }

    const { error } = await supabase.from("contact_submissions").insert([
      {
        name,
        email,
        project_type: projectType,
        message,
      },
    ]);

    if (error) {
      console.error("Supabase insert error:", error);
      await supabase
        .from("logs")
        .insert([{ event: "CONTACT_SUBMISSION_ERROR", details: error.message }])
        .then(
          () => undefined,
          () => undefined
        );

      return NextResponse.json(
        { success: false, message: "Failed to submit message" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error: unknown) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
