"use client"

import { motion } from "framer-motion"
import { AlertTriangle, CheckCircle, HelpCircle } from "lucide-react"
import { useMediaQuery } from "@/hooks/use-media-query"
import { Card } from "@/components/ui/card"

interface DetectorCardProps {
  scenario: any
  onClick: () => void
  userGuess?: string
  showResult?: boolean
}

export function DetectorCard({ scenario, onClick, userGuess, showResult }: DetectorCardProps) {
  const prefersReduced = useMediaQuery("(prefers-reduced-motion: reduce)")

  const iconMap = {
    suspicious: <AlertTriangle className="w-5 h-5 text-red-600" />,
    benign: <CheckCircle className="w-5 h-5 text-green-600" />,
    ambiguous: <HelpCircle className="w-5 h-5 text-yellow-600" />,
  }

  const colorMap = {
    suspicious: "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/30",
    benign: "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900/30",
    ambiguous: "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-900/30",
  }

  const motionVariants = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -6 },
        transition: { duration: 0.45, ease: "easeOut" },
        whileHover: { scale: 1.02, y: -4 },
      }

  const isCorrect = showResult && userGuess === scenario.label
  const isIncorrect = showResult && userGuess && userGuess !== scenario.label

  return (
    <motion.div {...motionVariants}>
      <Card
        onClick={onClick}
        className={`cursor-pointer transition-all duration-200 hover:shadow-lg border-2 ${colorMap[scenario.label as keyof typeof colorMap]} ${
          isCorrect ? "ring-2 ring-green-500" : isIncorrect ? "ring-2 ring-red-500" : ""
        }`}
        role="article"
        aria-label={`Training scenario: ${scenario.title}. Classification: ${scenario.label}`}
      >
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-3">
              {iconMap[scenario.label as keyof typeof iconMap]}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{scenario.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{scenario.description}</p>
              </div>
            </div>
            {showResult && (
              <div>
                {isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                {isIncorrect && <AlertTriangle className="w-5 h-5 text-red-600" />}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="inline-block px-2 py-1 rounded text-xs font-medium bg-white dark:bg-slate-800">
              <span className="text-gray-600 dark:text-gray-300">Classification: </span>
              <span className="font-bold text-gray-900 dark:text-white capitalize">{scenario.label}</span>
            </div>

            {showResult && userGuess && (
              <div className="inline-block px-2 py-1 rounded text-xs font-medium bg-white dark:bg-slate-800 ml-2">
                <span className="text-gray-600 dark:text-gray-300">Your guess: </span>
                <span className={`font-bold capitalize ${isCorrect ? "text-green-600" : "text-red-600"}`}>
                  {userGuess}
                </span>
              </div>
            )}
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            Click to see full analysis and simulation
          </p>
        </div>
      </Card>
    </motion.div>
  )
}
