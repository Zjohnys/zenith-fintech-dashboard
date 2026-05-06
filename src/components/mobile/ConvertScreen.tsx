"use client"

import { Button } from "@/components/ui/button"
import { ScreenType } from "./MobileShell"
import { ChevronLeft, ArrowUpDown, Info } from "lucide-react"

interface Props {
  onNavigate: (screen: ScreenType) => void
}

export function ConvertScreen({ onNavigate }: Props) {
  return (
    <div className="flex h-full flex-col bg-[var(--color-zenith-cream)] relative">
      
      {/* Header */}
      <div className="px-6 pt-14 pb-4 flex items-center justify-between">
        <button 
          onClick={() => onNavigate("dashboard")}
          className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-zenith-text-dark)] shadow-sm"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-semibold text-[var(--color-zenith-text-dark)]">Converter Moeda</h2>
        <div className="w-10 h-10"></div> {/* Placeholder for balance */}
      </div>

      <div className="flex-1 px-6 py-4 overflow-y-auto no-scrollbar">
        
        {/* Quote Card */}
        <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm mb-6">
          <div className="flex flex-col">
            <span className="text-xs text-[var(--color-zenith-text-light)]">Cotação Hoje</span>
            <span className="text-sm font-semibold text-[var(--color-zenith-text-dark)]">1,00 R$ = 0,20 $</span>
          </div>
          <button className="text-xs font-semibold text-[var(--color-zenith-cyan)] bg-[var(--color-zenith-pastel-cyan)] px-3 py-1.5 rounded-full">
            Comparar
          </button>
        </div>

        {/* Conversion Inputs */}
        <div className="relative">
          {/* From Input */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-2">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-[var(--color-zenith-text-light)]">De</span>
              <span className="text-xs font-medium text-[var(--color-zenith-text-light)]">Saldo: R$ 20.000,00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-3xl font-bold text-[var(--color-zenith-text-dark)]">1,00</span>
              <button 
                className="flex items-center gap-2 bg-[var(--color-zenith-gray-50)] rounded-full pl-2 pr-3 py-1.5"
                onClick={() => onNavigate("coin-selection")}
              >
                <div className="w-6 h-6 rounded-full bg-[var(--color-zenith-pastel-blue)] flex items-center justify-center text-[var(--color-zenith-navy)] font-bold text-[10px]">
                  BRL
                </div>
                <span className="text-sm font-semibold">Real</span>
              </button>
            </div>
          </div>

          {/* Swap Button */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <button className="w-12 h-12 rounded-full bg-[var(--color-zenith-navy)] flex items-center justify-center shadow-lg border-4 border-[var(--color-zenith-cream)]">
              <ArrowUpDown className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* To Input */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-[var(--color-zenith-text-light)]">Para</span>
              <span className="text-xs font-medium text-[var(--color-zenith-text-light)]">Saldo: $ 8.000,00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-3xl font-bold text-[var(--color-zenith-cyan)]">0,20</span>
              <button 
                className="flex items-center gap-2 bg-[var(--color-zenith-gray-50)] rounded-full pl-2 pr-3 py-1.5"
                onClick={() => onNavigate("coin-selection")}
              >
                <div className="w-6 h-6 rounded-full bg-[var(--color-zenith-pastel-cyan)] flex items-center justify-center text-[var(--color-zenith-cyan-dark)] font-bold text-[10px]">
                  USD
                </div>
                <span className="text-sm font-semibold">Dólar</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Info & CTA */}
      <div className="bg-white rounded-t-[2.5rem] p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] pb-10">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[var(--color-zenith-text-light)]" />
            <span className="text-sm font-medium text-[var(--color-zenith-text-light)]">Conversão instantânea</span>
          </div>
          <span className="text-sm font-medium text-[var(--color-zenith-text-dark)]">$ 4,25 Taxa</span>
        </div>
        
        <Button size="lg" className="w-full font-semibold shadow-lg shadow-[var(--color-zenith-cyan)]/20">
          Converter
        </Button>
      </div>
      
    </div>
  )
}
