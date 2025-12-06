"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, LogOut, Settings, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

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

      // Fetch profile
      const { data: profileData } = await supabase.from("profiles").select("*").eq("id", user.id).single()
      setProfile(profileData)

      // Fetch progress stats
      const { data: progressData } = await supabase.from("user_progress").select("*").eq("user_id", user.id)

      const completed = progressData?.length || 0
      const correct = progressData?.filter((p: any) => p.correct).length || 0
      const accuracy = completed > 0 ? Math.round((correct / completed) * 100) : 0

      setStats({
        completed,
        correct,
        accuracy,
        total: 5,
      })

      setLoading(false)
    }

    checkAuthAndFetchData()
  }, [router])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    )
  }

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
            <span className="text-sm text-gray-600 dark:text-gray-400">{profile?.email}</span>
            <button
              onClick={handleLogout}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
              aria-label="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome, {profile?.full_name || "User"}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Track your training progress and continue your ransomware detection training.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Scenarios Completed</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.completed}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">of {stats?.total} total scenarios</p>
              <div className="w-full bg-gray-200 dark:bg-slate-800 rounded-full h-2 mt-3">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${(stats?.completed / stats?.total) * 100}%` }}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Correct Answers</CardTitle>
              <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                <span className="text-sm font-bold text-green-600">✓</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats?.correct}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">out of {stats?.completed} attempts</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Accuracy Rate</CardTitle>
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                <span className="text-sm font-bold text-blue-600">%</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.accuracy}%</div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">success rate</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              <div className="w-8 h-8 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
                <span className="text-sm font-bold text-yellow-600">!</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold capitalize">
                {stats?.completed === stats?.total ? "Complete" : "In Progress"}
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {stats?.total - stats?.completed} remaining
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Continue Training</CardTitle>
              <CardDescription>
                {stats?.completed === 0
                  ? "Get started with your first training scenario"
                  : stats?.completed < stats?.total
                    ? `Complete your remaining ${stats?.total - stats?.completed} scenarios`
                    : "You have completed all training scenarios"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/scenarios">
                <Button className="w-full">{stats?.completed === 0 ? "Start Training" : "Continue Training"}</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>Manage your profile and preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent" disabled>
                <Settings className="w-4 h-4 mr-2" />
                Settings (Coming Soon)
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity / Progress Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Training Overview</CardTitle>
            <CardDescription>Summary of your defensive training progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Platform Status</span>
                <span className="text-sm font-semibold text-green-600">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Training Status</span>
                <span className="text-sm font-semibold">
                  {stats?.completed === stats?.total
                    ? "All Scenarios Complete ✓"
                    : `${stats?.completed}/${stats?.total} Completed`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Average Performance</span>
                <span className="text-sm font-semibold text-blue-600">{stats?.accuracy}% Accuracy</span>
              </div>
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 rounded-lg">
                <p className="text-sm text-blue-900 dark:text-blue-400">
                  <strong>Training Tip:</strong> Regular practice with these scenarios helps you develop a mental
                  framework for identifying ransomware threats. Review the detection signals (lexical, behavioral, and
                  prosodic) after each attempt.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
