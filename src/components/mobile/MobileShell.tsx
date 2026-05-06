"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { DashboardScreen } from "./DashboardScreen"
import { OnboardingScreen } from "./OnboardingScreen"
import { ConvertScreen } from "./ConvertScreen"
import { CoinSelectionScreen } from "./CoinSelectionScreen"

export type ScreenType = "onboarding" | "dashboard" | "convert" | "coin-selection"

export function MobileShell() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>("onboarding")

  const renderScreen = () => {
    switch (currentScreen) {
      case "onboarding":
        return <OnboardingScreen onNavigate={setCurrentScreen} />
      case "dashboard":
        return <DashboardScreen onNavigate={setCurrentScreen} />
      case "convert":
        return <ConvertScreen onNavigate={setCurrentScreen} />
      case "coin-selection":
        return <CoinSelectionScreen onNavigate={setCurrentScreen} />
      default:
        return <OnboardingScreen onNavigate={setCurrentScreen} />
    }
  }

  return (
    <div className="relative mx-auto h-[812px] w-[375px] overflow-hidden rounded-[3rem] border-[8px] border-white bg-[var(--color-zenith-cream)] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] ring-1 ring-gray-900/5">
      {/* Notch simulado */}
      <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-50">
        <div className="w-32 h-6 bg-white rounded-b-3xl"></div>
      </div>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="h-full w-full bg-[var(--color-zenith-cream)]"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
