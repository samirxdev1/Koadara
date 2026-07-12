import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, projectType, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!supabaseUrl || !supabaseServiceKey) {
       console.warn("Supabase credentials not set up. Returning success for dev mode.");
       return NextResponse.json({ success: true, message: "Message received (dev mode)" });
    }

    // Insert into Supabase
    const { error } = await supabase
      .from("contact_submissions")
      .insert([
        {
          name,
          email,
          project_type: projectType,
          message,
        },
      ]);

    if (error) {
      console.error("Supabase insert error:", error);
      
      // Log the error
      await supabase.from("logs").insert([
        { event: "CONTACT_SUBMISSION_ERROR", details: error.message }
      ]);

      return NextResponse.json(
        { success: false, message: "Failed to submit message" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "Message sent successfully" });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Contact API error:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
