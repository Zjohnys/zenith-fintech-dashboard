"use client"

import { Button } from "@/components/ui/button"
import { ScreenType } from "./MobileShell"
import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

interface Props {
  onNavigate: (screen: ScreenType) => void
}

export function OnboardingScreen({ onNavigate }: Props) {
  return (
    <div className="flex h-full flex-col p-6 pt-12 relative overflow-hidden">
      {/* Elementos decorativos de fundo */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-zenith-pastel-cyan)] rounded-full blur-3xl opacity-40 -mr-20 -mt-20"></div>
      <div className="absolute bottom-1/2 left-0 w-48 h-48 bg-[var(--color-zenith-pastel-blue)] rounded-full blur-3xl opacity-40 -ml-20"></div>

      <div className="flex-1 flex flex-col justify-center items-center text-center z-10">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="relative w-48 h-48 mb-10 flex items-center justify-center"
        >
          {/* Simulação da arte 3D de moedas empilhadas */}
          <div className="absolute w-32 h-32 bg-[var(--color-zenith-navy)] rounded-full border-4 border-white shadow-xl flex items-center justify-center transform -translate-x-6 translate-y-4 z-10">
            <span className="text-4xl text-[var(--color-zenith-pastel-blue)] font-bold">$</span>
          </div>
          <div className="absolute w-28 h-28 bg-[var(--color-zenith-cyan)] rounded-full border-4 border-white shadow-xl flex items-center justify-center transform translate-x-8 -translate-y-6 z-20">
            <span className="text-3xl text-white font-bold">â‚¬</span>
          </div>
          <div className="absolute w-24 h-24 bg-white rounded-full border-4 border-[var(--color-zenith-pastel-indigo)] shadow-xl flex items-center justify-center transform -translate-x-2 -translate-y-10 z-0">
            <span className="text-2xl text-[var(--color-zenith-text-dark)] font-bold">R$</span>
          </div>
          <div className="absolute w-20 h-20 bg-[var(--color-zenith-pastel-cyan)] rounded-full border-4 border-white shadow-xl flex items-center justify-center transform translate-x-12 translate-y-12 z-30">
            <span className="text-2xl text-[var(--color-zenith-cyan-dark)] font-bold">¥</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white shadow-sm border border-gray-100 mb-6">
            <Sparkles className="w-4 h-4 text-[var(--color-zenith-cyan)]" />
            <span className="text-xs font-semibold text-[var(--color-zenith-text-dark)] uppercase tracking-wider">+40 Moedas para você</span>
          </div>
          
          <h1 className="text-4xl font-bold text-[var(--color-zenith-text-dark)] mb-4 tracking-tight leading-tight">
            Dinheiro sem fronteiras.
          </h1>
          <p className="text-[var(--color-zenith-text-light)] text-base px-2">
            Use, guarde e mova seu dinheiro em qualquer lugar do mundo.
          </p>
        </motion.div>
      </div>

      <motion.div 
        className="flex flex-col gap-3 z-10 pb-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Button size="lg" className="w-full font-semibold shadow-lg shadow-[var(--color-zenith-cyan)]/20" onClick={() => onNavigate("dashboard")}>
          Começar Agora
        </Button>
        <Button size="lg" variant="white" className="w-full font-semibold" onClick={() => onNavigate("dashboard")}>
          Fazer login
        </Button>
      </motion.div>
    </div>
  )
}
