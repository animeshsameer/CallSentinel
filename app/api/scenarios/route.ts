import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: scenarios, error } = await supabase
      .from("scenarios")
      .select("*")
      .order("created_at", { ascending: true })

    if (error) throw error

    return NextResponse.json(scenarios)
  } catch (error) {
    console.error("Scenarios API error:", error)
    return NextResponse.json({ error: "Failed to fetch scenarios" }, { status: 500 })
  }
}
