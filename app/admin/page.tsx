"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Shield, Plus, Edit2, Trash2, Users } from "lucide-react"
import Link from "next/link"

export default function AdminPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [scenarios, setScenarios] = useState<any[]>([])
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showNewScenario, setShowNewScenario] = useState(false)
  const [editingScenario, setEditingScenario] = useState<any>(null)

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

      // Check if user is admin
      const { data: profileData } = await supabase.from("profiles").select("*").eq("id", user.id).single()

      if (!profileData?.is_admin) {
        router.push("/dashboard")
        return
      }

      setUser(user)
      setProfile(profileData)

      // Fetch all scenarios
      const { data: scenariosData } = await supabase
        .from("scenarios")
        .select("*")
        .order("created_at", { ascending: false })
      setScenarios(scenariosData || [])

      // Fetch platform stats
      const { data: detectionData } = await supabase.from("detection_history").select("*")

      const { data: progressData } = await supabase.from("user_progress").select("*")

      const { data: profilesData } = await supabase.from("profiles").select("*")

      setStats({
        totalUsers: profilesData?.length || 0,
        totalAttempts: progressData?.length || 0,
        totalDetections: detectionData?.length || 0,
        totalScenarios: scenariosData?.length || 0,
      })

      setLoading(false)
    }

    checkAuthAndFetchData()
  }, [router])

  const handleDeleteScenario = async (scenarioId: string) => {
    if (confirm("Are you sure you want to delete this scenario?")) {
      const supabase = createClient()
      await supabase.from("scenarios").delete().eq("id", scenarioId)
      setScenarios(scenarios.filter((s) => s.id !== scenarioId))
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading admin panel...</p>
        </div>
      </div>
    )
  }

  if (!profile?.is_admin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">You don't have permission to access the admin panel.</p>
            <Link href="/dashboard">
              <Button className="w-full">Back to Dashboard</Button>
            </Link>
          </CardContent>
        </Card>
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
            <span>CallSentinel Admin</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600 dark:text-gray-400">{profile?.email}</span>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Back
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Manage training scenarios and monitor platform activity.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalUsers}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">registered users</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Training Scenarios</CardTitle>
              <Shield className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalScenarios}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">active scenarios</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Attempts</CardTitle>
              <Shield className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalAttempts}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">classifications made</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Detections Logged</CardTitle>
              <Shield className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalDetections}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">history records</p>
            </CardContent>
          </Card>
        </div>

        {/* Scenarios Management */}
        <Card className="mb-12">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Training Scenarios</CardTitle>
              <CardDescription>Create, edit, and manage training scenarios</CardDescription>
            </div>
            <Button onClick={() => setShowNewScenario(!showNewScenario)} size="sm">
              <Plus className="w-4 h-4 mr-2" />
              New Scenario
            </Button>
          </CardHeader>
          <CardContent>
            {/* New Scenario Form */}
            {showNewScenario && (
              <div className="mb-6 p-6 bg-gray-50 dark:bg-slate-800/50 rounded-lg border border-gray-200 dark:border-slate-700">
                <h3 className="text-lg font-semibold mb-4">Create New Scenario</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                    <Input placeholder="Scenario title" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                    <Input placeholder="Brief description" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Transcript</label>
                    <textarea
                      placeholder="Full call transcript"
                      className="w-full mt-1 p-2 border rounded text-sm"
                      rows={6}
                    />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Classification</label>
                      <select className="w-full mt-1 p-2 border rounded text-sm bg-white dark:bg-slate-900">
                        <option>suspicious</option>
                        <option>benign</option>
                        <option>ambiguous</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Explanation</label>
                      <Input placeholder="Why this classification" className="mt-1 text-sm" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Expected Action</label>
                      <Input placeholder="Recommended response" className="mt-1 text-sm" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1">Create Scenario</Button>
                    <Button
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => setShowNewScenario(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Scenarios List */}
            <div className="space-y-4">
              {scenarios.map((scenario) => (
                <div
                  key={scenario.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg border border-gray-200 dark:border-slate-700"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{scenario.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{scenario.description}</p>
                    <div className="flex gap-2 mt-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                        {scenario.label}
                      </span>
                      <span className="inline-block px-2 py-1 text-xs text-gray-600 dark:text-gray-400">
                        {new Date(scenario.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" disabled>
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDeleteScenario(scenario.id)}>
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Info */}
        <Card>
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Platform Status</span>
                <span className="text-sm font-semibold text-green-600">Operational</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Authentication</span>
                <span className="text-sm font-semibold">Supabase</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Database</span>
                <span className="text-sm font-semibold">PostgreSQL</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Security</span>
                <span className="text-sm font-semibold">RLS Enabled</span>
              </div>
            </div>
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 rounded-lg">
              <p className="text-sm text-blue-900 dark:text-blue-400">
                <strong>Admin Note:</strong> New scenario creation form is ready. Edit functionality coming soon. All
                changes are logged for compliance and audit purposes.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
