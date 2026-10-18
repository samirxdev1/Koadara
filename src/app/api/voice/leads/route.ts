import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function verifyApiKey(req: Request): boolean {
  const apiKey = req.headers.get("x-api-key");
  const expectedKey = process.env.VOICE_AGENT_API_KEY;

  if (!apiKey || !expectedKey) {
    return false;
  }

  const keyBuffer = Buffer.from(apiKey);
  const expectedBuffer = Buffer.from(expectedKey);

  if (keyBuffer.length !== expectedBuffer.length) {
    crypto.timingSafeEqual(keyBuffer, keyBuffer);
    return false;
  }

  return crypto.timingSafeEqual(keyBuffer, expectedBuffer);
}

function getSupabaseClient() {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error("Missing Supabase configuration");
  }

  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

const leadSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters"),
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .toLowerCase()
    .email("Email must be a valid format"),
  service_interest: z
    .string({ required_error: "Service interest is required" })
    .trim()
    .min(2, "Service interest must be at least 2 characters")
    .max(200, "Service interest must be at most 200 characters"),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes cannot exceed 1000 characters")
    .optional()
    .nullable()
    .transform((val) => val ?? undefined),
  phone: z
    .string()
    .trim()
    .max(20, "Phone cannot exceed 20 characters")
    .optional()
    .nullable()
    .transform((val) => val ?? undefined),
  source: z
    .string()
    .trim()
    .optional()
    .transform((val) => val || "voice_agent_inbound"),
});

export async function GET(req: Request) {
  try {
    if (!verifyApiKey(req)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("GET /api/voice/leads error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    if (!verifyApiKey(req)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid input",
          details: ["Malformed JSON body"],
        },
        { status: 400 }
      );
    }

    const validationResult = leadSchema.safeParse(rawBody);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid input",
          details: validationResult.error.issues,
        },
        { status: 400 }
      );
    }

    const { name, email, service_interest, notes, phone, source } = validationResult.data;

    const supabase = getSupabaseClient();

    // Prevent duplicate spam within last 10 minutes
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { data: duplicates, error: duplicateError } = await supabase
      .from("leads")
      .select("id")
      .eq("email", email)
      .eq("service_interest", service_interest)
      .gte("created_at", tenMinutesAgo)
      .limit(1);

    if (duplicateError) {
      console.error("Database error while checking duplicate leads:", duplicateError);
      return NextResponse.json(
        { success: false, error: "Save failed" },
        { status: 500 }
      );
    }

    if (duplicates && duplicates.length > 0) {
      return NextResponse.json(
        { success: true, duplicate: true },
        { status: 200 }
      );
    }

    // Insert lead
    const { data: insertedLead, error: insertError } = await supabase
      .from("leads")
      .insert({
        name,
        email,
        service_interest,
        notes: notes ?? null,
        phone: phone ?? null,
        source,
      })
      .select("id")
      .single();

    if (insertError || !insertedLead) {
      console.error("Database error while inserting lead:", insertError);
      return NextResponse.json(
        { success: false, error: "Save failed" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, id: insertedLead.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Unhandled error in POST /api/voice/leads:", error);
    return NextResponse.json(
      { success: false, error: "Save failed" },
      { status: 500 }
    );
  }
}
