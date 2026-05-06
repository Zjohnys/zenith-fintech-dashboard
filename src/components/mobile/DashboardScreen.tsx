"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ScreenType } from "./MobileShell"
import { Bell, Gift, ArrowUpRight, ArrowDownLeft, Plus, Home, CreditCard, LineChart, History, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

interface Props {
  onNavigate: (screen: ScreenType) => void
}

export function DashboardScreen({ onNavigate }: Props) {
  return (
    <div className="flex h-full flex-col bg-[var(--color-zenith-gray-50)] relative">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        
        {/* Header */}
        <div className="px-6 pt-12 pb-4 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--color-zenith-pastel-cyan)] border border-white shadow-sm overflow-hidden flex items-center justify-center">
              {/* Fallback image if no real image */}
              <span className="text-[var(--color-zenith-cyan-dark)] font-bold text-lg">F</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-[var(--color-zenith-text-light)]">Seja bem-vinda</span>
              <span className="text-sm font-semibold text-[var(--color-zenith-text-dark)]">Fernanda Torres</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full bg-[var(--color-zenith-gray-50)] flex items-center justify-center text-[var(--color-zenith-text-dark)]">
              <Gift className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-full bg-[var(--color-zenith-gray-50)] flex items-center justify-center text-[var(--color-zenith-text-dark)] relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-zenith-cyan)] rounded-full border border-white"></span>
            </button>
          </div>
        </div>

        {/* Main Card */}
        <div className="px-6 py-4">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-[var(--color-zenith-navy)] rounded-[2rem] p-6 text-white shadow-xl shadow-[var(--color-zenith-navy)]/20 relative overflow-hidden"
          >
            {/* Decoração bg */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <p className="text-white/70 text-sm font-medium mb-1">Saldo Total</p>
              <h2 className="text-3xl font-bold tracking-tight mb-6">R$ 20.000,00</h2>
              
              <div className="flex justify-between items-center gap-3">
                <button className="flex flex-col items-center gap-2 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors backdrop-blur-md border border-white/5">
                    <Plus className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-medium text-white/90">Depósito</span>
                </button>
                <button className="flex flex-col items-center gap-2 group" onClick={() => onNavigate("convert")}>
                  <div className="w-12 h-12 rounded-2xl bg-[var(--color-zenith-cyan)] flex items-center justify-center shadow-lg shadow-[var(--color-zenith-cyan)]/30 group-hover:bg-[var(--color-zenith-cyan-dark)] transition-colors">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-medium text-white/90">Transferir</span>
                </button>
                <button className="flex flex-col items-center gap-2 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors backdrop-blur-md border border-white/5">
                    <ArrowDownLeft className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-medium text-white/90">Receber</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Outras Moedas */}
        <div className="px-6 py-2">
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-lg font-semibold text-[var(--color-zenith-text-dark)]">Suas moedas</h3>
            <button className="text-sm font-medium text-[var(--color-zenith-cyan)]">Ver todas</button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6">
            <Card className="min-w-[140px] rounded-2xl shrink-0 p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-[var(--color-zenith-pastel-blue)] flex items-center justify-center text-[var(--color-zenith-navy)] font-bold text-xs">
                  US
                </div>
                <span className="text-sm font-medium text-[var(--color-zenith-text-light)]">Dólar</span>
              </div>
              <p className="text-lg font-bold text-[var(--color-zenith-text-dark)]">$ 8.000,00</p>
            </Card>
            
            <Card className="min-w-[140px] rounded-2xl shrink-0 p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-[var(--color-zenith-pastel-indigo)] flex items-center justify-center text-[var(--color-zenith-cyan-dark)] font-bold text-xs">
                  EU
                </div>
                <span className="text-sm font-medium text-[var(--color-zenith-text-light)]">Euro</span>
              </div>
              <p className="text-lg font-bold text-[var(--color-zenith-text-dark)]">â‚¬ 4.000,00</p>
            </Card>
          </div>
        </div>

        {/* Cartão Digital */}
        <div className="px-6 py-4">
          <h3 className="text-lg font-semibold text-[var(--color-zenith-text-dark)] mb-4">Cartão Digital</h3>
          <div className="relative h-40">
            {/* Cartão Verde (trás) */}
            <div className="absolute top-4 right-0 left-8 h-full bg-[var(--color-zenith-navy)] rounded-2xl opacity-60 transform rotate-3"></div>
            {/* Cartão Laranja (frente) */}
            <div className="absolute top-0 right-4 left-0 h-full bg-gradient-to-br from-[var(--color-zenith-cyan)] to-[var(--color-zenith-cyan-dark)] rounded-2xl shadow-lg p-5 flex flex-col justify-between text-white">
              <div className="flex justify-between items-start">
                <span className="font-bold tracking-wider">ZARP</span>
                <Sparkles className="w-5 h-5 text-white/50" />
              </div>
              <div>
                <p className="text-white/80 text-xs mb-1">•••• •••• •••• 4209</p>
                <div className="flex justify-between items-end">
                  <p className="font-medium text-sm">Fernanda Torres</p>
                  <div className="w-8 h-5 bg-white/20 rounded-md backdrop-blur-sm flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-red-500/80 -mr-1"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transações Recentes */}
        <div className="px-6 py-4">
          <h3 className="text-lg font-semibold text-[var(--color-zenith-text-dark)] mb-4">Histórico</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-sm">
                  Nu
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-zenith-text-dark)]">Depósito feito</p>
                  <p className="text-xs text-[var(--color-zenith-text-light)]">14 de Abril</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-[var(--color-zenith-navy)]">+ $ 25,00</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-sm">
                  Amz
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-zenith-text-dark)]">Amazon Prime</p>
                  <p className="text-xs text-[var(--color-zenith-text-light)]">12 de Abril</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-[var(--color-zenith-text-dark)]">- R$ 14,90</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 inset-x-0 h-20 bg-white border-t border-gray-100 px-6 flex justify-between items-center z-20 pb-4">
        <button className="flex flex-col items-center gap-1 text-[var(--color-zenith-cyan)]">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-[var(--color-zenith-text-light)] hover:text-[var(--color-zenith-text-dark)] transition-colors">
          <CreditCard className="w-6 h-6" />
          <span className="text-[10px] font-medium">Cartão</span>
        </button>
        
        {/* Floating Action Button */}
        <div className="relative -top-5">
          <button className="w-14 h-14 rounded-full bg-[var(--color-zenith-navy)] flex items-center justify-center shadow-lg shadow-[var(--color-zenith-navy)]/30 border-4 border-white transform transition-transform hover:scale-105 active:scale-95" onClick={() => onNavigate("coin-selection")}>
            <Plus className="w-6 h-6 text-white" />
          </button>
        </div>

        <button className="flex flex-col items-center gap-1 text-[var(--color-zenith-text-light)] hover:text-[var(--color-zenith-text-dark)] transition-colors">
          <LineChart className="w-6 h-6" />
          <span className="text-[10px] font-medium">Investir</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-[var(--color-zenith-text-light)] hover:text-[var(--color-zenith-text-dark)] transition-colors">
          <History className="w-6 h-6" />
          <span className="text-[10px] font-medium">Histórico</span>
        </button>
      </div>
    </div>
  )
}
