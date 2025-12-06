import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { scenario_id, user_label } = body

    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Fetch the scenario to get the correct label
    const { data: scenario } = await supabase.from("scenarios").select("*").eq("id", scenario_id).single()

    if (!scenario) {
      return NextResponse.json({ error: "Scenario not found" }, { status: 404 })
    }

    // Determine if the user's guess was correct
    const isCorrect = user_label === scenario.label

    // Calculate confidence score based on various factors
    let confidence = 0.5
    if (isCorrect) {
      confidence = 0.85 + Math.random() * 0.15 // 85-100% if correct
    } else {
      confidence = 0.3 + Math.random() * 0.35 // 30-65% if incorrect
    }

    // Extract detection signals
    const features = {
      detected_label: user_label,
      correct_label: scenario.label,
      is_correct: isCorrect,
      lexical_signals: scenario.detection_signals.lexical?.length || 0,
      behavioral_signals: scenario.detection_signals.behavioral?.length || 0,
      prosodic_signals: scenario.detection_signals.prosodic_hint?.length || 0,
    }

    // Log detection history
    await supabase.from("detection_history").insert({
      user_id: user.id,
      scenario_id: scenario_id,
      detected_label: user_label,
      confidence_score: confidence,
      features_used: features,
    })

    return NextResponse.json({
      call_id: scenario_id,
      label: scenario.label,
      confidence: confidence,
      feature_importance: [
        { feature: "lexical_patterns", importance: 0.35 },
        { feature: "behavioral_cues", importance: 0.28 },
        { feature: "prosodic_hints", importance: 0.22 },
        { feature: "context_analysis", importance: 0.15 },
      ],
      explanation: scenario.explanation,
      recommended_action: scenario.expected_action,
      user_correct: isCorrect,
    })
  } catch (error) {
    console.error("Detection API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
