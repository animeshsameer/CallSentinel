"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Play, Pause, SkipForward } from "lucide-react"
import { useMediaQuery } from "@/hooks/use-media-query"
import { Button } from "@/components/ui/button"

interface ScenarioModalProps {
  scenario: any
  isOpen: boolean
  onClose: () => void
  onSubmit: (userLabel: string) => void
  userGuess?: string
}

export default function ScenarioModal({ scenario, isOpen, onClose, onSubmit, userGuess }: ScenarioModalProps) {
  const prefersReduced = useMediaQuery("(prefers-reduced-motion: reduce)")
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [selectedLabel, setSelectedLabel] = useState<string | null>(userGuess || null)
  const [showFeedback, setShowFeedback] = useState(!!userGuess)

  const lines = scenario?.transcript.split(".").filter((l: string) => l.trim()) || []

  useEffect(() => {
    if (!isOpen) {
      setIsPlaying(false)
      setCurrentLineIndex(0)
    }
  }, [isOpen])

  const handlePlay = () => {
    if (isPlaying) {
      window.speechSynthesis.pause()
      setIsPlaying(false)
    } else {
      window.speechSynthesis.resume?.()
      if (window.speechSynthesis.paused === false && window.speechSynthesis.speaking) {
        setIsPlaying(true)
      } else {
        const textToSpeak = lines.slice(currentLineIndex).join(". ")
        const utterance = new SpeechSynthesisUtterance(textToSpeak)
        utterance.rate = 0.95
        utterance.onend = () => setIsPlaying(false)
        if (!prefersReduced) {
          window.speechSynthesis.speak(utterance)
        }
        setIsPlaying(true)
      }
    }
  }

  const handleSkip = () => {
    window.speechSynthesis.cancel()
    setIsPlaying(false)
    setCurrentLineIndex(Math.min(currentLineIndex + 1, lines.length - 1))
  }

  const handleReset = () => {
    window.speechSynthesis.cancel()
    setIsPlaying(false)
    setCurrentLineIndex(0)
  }

  const handleSubmit = (label: string) => {
    setSelectedLabel(label)
    onSubmit(label)
    setShowFeedback(true)
  }

  const isCorrect = showFeedback && selectedLabel === scenario.label
  const isIncorrect = showFeedback && selectedLabel && selectedLabel !== scenario.label

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white dark:bg-slate-900 rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-gray-200 dark:border-slate-800"
            initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0.98, opacity: 0 }}
            transition={prefersReduced ? {} : { type: "spring", damping: 20, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-start p-6 border-b border-gray-200 dark:border-slate-800 bg-gradient-to-r from-blue-50 to-transparent dark:from-blue-950/20 dark:to-transparent">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Training Simulation</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{scenario?.title}</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Transcript Section */}
              <div className="p-6 border-b border-gray-200 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Call Transcript</h3>
                <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4 border border-blue-200 dark:border-blue-900/30">
                  <div className="font-mono text-sm text-gray-800 dark:text-gray-200 space-y-2 leading-relaxed">
                    {lines.map((line: string, idx: number) => (
                      <div
                        key={idx}
                        className={`p-2 rounded transition ${
                          idx === currentLineIndex
                            ? "bg-blue-200 dark:bg-blue-900/40 border-l-4 border-blue-600 font-semibold"
                            : idx < currentLineIndex
                              ? "opacity-60 text-gray-600 dark:text-gray-400"
                              : ""
                        }`}
                      >
                        {line.trim()}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Detection Signals */}
              <div className="p-6 border-b border-gray-200 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Detection Analysis</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 dark:bg-slate-800/50 rounded p-4">
                    <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">Lexical Signals</p>
                    <ul className="text-xs text-gray-700 dark:text-gray-300 space-y-1">
                      {scenario?.detection_signals?.lexical?.slice(0, 3).map((signal: string, i: number) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-blue-600">•</span>
                          <span>{signal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-800/50 rounded p-4">
                    <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">Behavioral Cues</p>
                    <ul className="text-xs text-gray-700 dark:text-gray-300 space-y-1">
                      {scenario?.detection_signals?.behavioral?.slice(0, 3).map((signal: string, i: number) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-red-600">•</span>
                          <span>{signal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-800/50 rounded p-4">
                    <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">Prosodic Hints</p>
                    <ul className="text-xs text-gray-700 dark:text-gray-300 space-y-1">
                      {scenario?.detection_signals?.prosodic_hint?.slice(0, 3).map((signal: string, i: number) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-yellow-600">•</span>
                          <span>{signal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Explanation */}
              <div className="p-6 border-b border-gray-200 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Explanation</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">{scenario?.explanation}</p>
              </div>

              {/* Classification Section */}
              <div className="p-6 border-b border-gray-200 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Your Classification</h3>
                <div className="grid grid-cols-3 gap-3">
                  {(["suspicious", "benign", "ambiguous"] as const).map((label) => (
                    <button
                      key={label}
                      onClick={() => !showFeedback && handleSubmit(label)}
                      disabled={showFeedback}
                      className={`py-3 px-4 rounded-lg font-medium transition-all text-sm ${
                        selectedLabel === label
                          ? label === "suspicious"
                            ? "bg-red-600 text-white"
                            : label === "benign"
                              ? "bg-green-600 text-white"
                              : "bg-yellow-600 text-white"
                          : "bg-gray-200 dark:bg-slate-800 text-gray-900 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-slate-700"
                      } ${showFeedback ? "cursor-not-allowed opacity-75" : "cursor-pointer"}`}
                    >
                      <span className="capitalize">{label}</span>
                    </button>
                  ))}
                </div>
                {showFeedback && (
                  <div
                    className={`mt-4 p-4 rounded-lg text-sm font-medium ${
                      isCorrect
                        ? "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 border border-green-300 dark:border-green-900/50"
                        : isIncorrect
                          ? "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400 border border-red-300 dark:border-red-900/50"
                          : ""
                    }`}
                  >
                    {isCorrect && `Correct! This is a ${scenario.label} call.`}
                    {isIncorrect && `Incorrect. This call is actually ${scenario.label}, not ${selectedLabel}.`}
                  </div>
                )}
              </div>

              {/* Recommended Action */}
              <div className="p-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Recommended Action</h3>
                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 rounded-lg p-4">
                  <p className="text-sm text-blue-900 dark:text-blue-400">{scenario?.expected_action}</p>
                </div>
              </div>
            </div>

            {/* Controls and Footer */}
            <div className="border-t border-gray-200 dark:border-slate-800 p-6 bg-gray-50 dark:bg-slate-950/50">
              <div className="flex flex-col gap-4">
                {/* Audio Controls */}
                <div className="flex gap-3">
                  <Button
                    onClick={handlePlay}
                    disabled={prefersReduced}
                    variant={isPlaying ? "default" : "outline"}
                    className="flex-1 flex items-center justify-center gap-2"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        Play Scenario
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={handleSkip}
                    disabled={currentLineIndex >= lines.length - 1 || prefersReduced}
                    variant="outline"
                    className="flex items-center justify-center gap-2"
                  >
                    <SkipForward className="w-4 h-4" />
                  </Button>
                  <Button onClick={handleReset} disabled={currentLineIndex === 0 || prefersReduced} variant="outline">
                    Reset
                  </Button>
                </div>

                {/* Close Button */}
                <Button onClick={onClose} className="w-full">
                  Close Simulation
                </Button>

                {/* Training Notice */}
                <div className="bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-900/50 rounded p-3 text-xs text-red-800 dark:text-red-400 font-semibold">
                  TRAINING SIMULATION — DO NOT USE FOR REAL-WORLD CONTACT.
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
