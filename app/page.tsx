"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, CheckCircle, HelpCircle, Shield, Zap, Users } from "lucide-react"

export default function HomePage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()
    const checkAuth = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }
    checkAuth()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm border-b border-gray-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <Shield className="w-6 h-6 text-blue-600" />
            <span className="text-gray-900 dark:text-white">CallSentinel</span>
          </Link>
          <div className="flex items-center gap-4">
            {loading ? null : user ? (
              <>
                <Link href="/dashboard">
                  <Button variant="outline">Dashboard</Button>
                </Link>
                <Link href="/auth/logout">
                  <Button variant="ghost">Logout</Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="outline">Login</Button>
                </Link>
                <Link href="/auth/sign-up">
                  <Button>Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side content */}
            <div className="flex flex-col gap-6">
              <div className="space-y-2">
                <div className="inline-block bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-3 py-1 rounded-full text-sm font-semibold">
                  Defensive Training Platform
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                  Recognize Ransomware Extortion Calls
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  Train your team to identify and respond to threat calls with confidence. Consent-first detection
                  platform for defensive security.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                {user ? (
                  <Link href="/scenarios">
                    <Button size="lg" className="w-full sm:w-auto">
                      Start Training <Zap className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                ) : (
                  <Link href="/auth/sign-up">
                    <Button size="lg" className="w-full sm:w-auto">
                      Get Started Free <Zap className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                )}
                <Link href="#features">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                    Learn More
                  </Button>
                </Link>
              </div>

              {/* Safety disclaimer */}
              <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 rounded-lg p-4 text-sm text-red-800 dark:text-red-400">
                <strong>Safety Notice:</strong> CallSentinel is a defensive educational tool. All content is
                training-only and must not be used for real-world extortion or unsolicited contact.
              </div>
            </div>

            {/* Right side - Feature preview */}
            <div className="hidden md:flex flex-col gap-4">
              <div className="bg-white dark:bg-slate-900 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-slate-800">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Suspicious Call</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">85% confidence</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Benign Call</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">90% confidence</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Ambiguous Call</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">65% confidence</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/10 rounded-lg p-6 border border-blue-200 dark:border-blue-900/30">
                <p className="text-sm text-blue-900 dark:text-blue-400">
                  <strong>5 Real-World Scenarios</strong> covering suspicious ransomware threats, benign calls, social
                  engineering, and edge cases.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose CallSentinel?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A comprehensive training platform built with security professionals in mind.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Shield className="w-8 h-8 text-blue-600 mb-2" />
                <CardTitle>Consent-First Design</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Explicit user consent required for all training activities. Transparent about data handling and
                  retention policies.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <AlertTriangle className="w-8 h-8 text-red-600 mb-2" />
                <CardTitle>Real-World Scenarios</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Five detailed training scenarios covering suspicious ransomware calls, social engineering, and edge
                  cases with expert analysis.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-8 h-8 text-green-600 mb-2" />
                <CardTitle>Team Progress Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Track individual and team progress. Admin dashboard for managing training content and monitoring
                  completion rates.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Zap className="w-8 h-8 text-yellow-600 mb-2" />
                <CardTitle>Interactive Simulator</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Listen to realistic call simulations with live transcripts. Test your ability to identify threats in
                  real-time.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
                <CardTitle>Detailed Explanations</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Comprehensive analysis of detection signals: lexical patterns, behavioral cues, and prosodic hints for
                  each scenario.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <HelpCircle className="w-8 h-8 text-blue-600 mb-2" />
                <CardTitle>Accessible Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  WCAG AA compliant interface. Supports reduced motion preferences. Keyboard navigation and screen
                  reader compatible.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-900 dark:to-blue-950">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Train Your Team?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Start with our free training scenarios today. No credit card required.
          </p>
          {user ? (
            <Link href="/scenarios">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                Access Scenarios
              </Button>
            </Link>
          ) : (
            <Link href="/auth/sign-up">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                Create Free Account
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-gray-900 dark:bg-slate-950 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-white mb-4">CallSentinel</h3>
              <p className="text-sm">Defensive training for ransomware call detection.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#features" className="hover:text-white transition">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/scenarios" className="hover:text-white transition">
                    Training Scenarios
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Security</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <p className="text-xs">
                All content is for defensive training only. Do not use for real-world extortion.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2025 CallSentinel. All rights reserved. Training-only platform.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
