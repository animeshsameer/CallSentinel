"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { DetectorCard } from "@/components/detector-card"
import ScenarioModal from "@/components/scenario-modal"
import { Shield } from "lucide-react"
import Link from "next/link"

export default function ScenariosPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [scenarios, setScenarios] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedScenario, setSelectedScenario] = useState<any>(null)
  const [userProgress, setUserProgress] = useState<any>({})

  useEffect(() => {
    const supabase = createClient()
    const checkAuthAndFetchData = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        router.push("/auth/login")
        return
      }
      setUser(user)

      // Fetch scenarios
      const { data: scenariosData } = await supabase
        .from("scenarios")
        .select("*")
        .order("created_at", { ascending: true })
      setScenarios(scenariosData || [])

      // Fetch user progress
      const { data: progressData } = await supabase.from("user_progress").select("*").eq("user_id", user.id)

      const progressMap: any = {}
      progressData?.forEach((p: any) => {
        progressMap[p.scenario_id] = p
      })
      setUserProgress(progressMap)

      setLoading(false)
    }

    checkAuthAndFetchData()
  }, [router])

  const handleScenarioSubmit = async (userLabel: string) => {
    if (!selectedScenario || !user) return

    const supabase = createClient()
    const { error } = await supabase.from("user_progress").insert({
      user_id: user.id,
      scenario_id: selectedScenario.id,
      user_label: userLabel,
      correct: userLabel === selectedScenario.label,
    })

    if (!error) {
      const updatedProgress = { ...userProgress }
      updatedProgress[selectedScenario.id] = {
        user_label: userLabel,
        correct: userLabel === selectedScenario.label,
      }
      setUserProgress(updatedProgress)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading training scenarios...</p>
        </div>
      </div>
    )
  }

  const completedCount = Object.values(userProgress).length
  const correctCount = Object.values(userProgress).filter((p: any) => p.correct).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm border-b border-gray-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <Shield className="w-6 h-6 text-blue-600" />
            <span>CallSentinel</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-semibold text-gray-900 dark:text-white">{completedCount}</span>/{scenarios.length}{" "}
              completed
            </div>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Training Scenarios</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Review and classify 5 real-world call scenarios. Listen to the simulation, read the transcript, and test
            your ability to identify threats.
          </p>
        </div>

        {/* Progress summary */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-gray-200 dark:border-slate-800">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Scenarios</div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{scenarios.length}</div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-gray-200 dark:border-slate-800">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Completed</div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{completedCount}</div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-gray-200 dark:border-slate-800">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Correct</div>
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">{correctCount}</div>
          </div>
        </div>

        {/* Scenarios Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {scenarios.map((scenario) => (
            <DetectorCard
              key={scenario.id}
              scenario={scenario}
              onClick={() => setSelectedScenario(scenario)}
              userGuess={userProgress[scenario.id]?.user_label}
              showResult={!!userProgress[scenario.id]}
            />
          ))}
        </div>

        {/* Safety Notice */}
        <div className="mt-12 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 rounded-lg p-6 text-red-800 dark:text-red-400">
          <h3 className="font-semibold mb-2">Training Simulation Notice</h3>
          <p className="text-sm">
            All scenarios are entirely fictional and designed for defensive training purposes only. Never use this
            information to contact real individuals or organizations. CallSentinel is an educational platform for
            recognizing extortion threats.
          </p>
        </div>
      </main>

      {/* Scenario Modal */}
      {selectedScenario && (
        <ScenarioModal
          scenario={selectedScenario}
          isOpen={!!selectedScenario}
          onClose={() => setSelectedScenario(null)}
          onSubmit={handleScenarioSubmit}
          userGuess={userProgress[selectedScenario.id]?.user_label}
        />
      )}
    </div>
  )
}
