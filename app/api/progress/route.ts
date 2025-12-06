import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: progress, error } = await supabase.from("user_progress").select("*").eq("user_id", user.id)

    if (error) throw error

    const completed = progress?.length || 0
    const correct = progress?.filter((p) => p.correct).length || 0
    const accuracy = completed > 0 ? Math.round((correct / completed) * 100) : 0

    return NextResponse.json({
      completed,
      correct,
      accuracy,
      total: 5,
      progress,
    })
  } catch (error) {
    console.error("Progress API error:", error)
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 })
  }
}
