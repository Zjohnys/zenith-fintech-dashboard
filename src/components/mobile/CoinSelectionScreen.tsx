"use client"

import { ScreenType } from "./MobileShell"
import { ChevronLeft, Search } from "lucide-react"

interface Props {
  onNavigate: (screen: ScreenType) => void
}

const coins = [
  { code: "USD", name: "Dólar Americano", symbol: "$", color: "bg-blue-100", text: "text-blue-700" },
  { code: "BRL", name: "Real Brasileiro", symbol: "R$", color: "bg-[var(--color-zenith-pastel-blue)]", text: "text-[var(--color-zenith-navy)]" },
  { code: "EUR", name: "Euro", symbol: "â‚¬", color: "bg-[var(--color-zenith-pastel-indigo)]", text: "text-[var(--color-zenith-cyan-dark)]" },
  { code: "JPY", name: "Iene Japonês", symbol: "¥", color: "bg-red-100", text: "text-red-700" },
  { code: "GBP", name: "Libra Esterlina", symbol: "Â£", color: "bg-purple-100", text: "text-purple-700" },
  { code: "CAD", name: "Dólar Canadense", symbol: "C$", color: "bg-orange-100", text: "text-orange-700" },
  { code: "ARS", name: "Peso Argentino", symbol: "$", color: "bg-cyan-100", text: "text-cyan-700" },
  { code: "CNY", name: "Yuan Chinês", symbol: "¥", color: "bg-red-50", text: "text-red-600" },
]

export function CoinSelectionScreen({ onNavigate }: Props) {
  return (
    <div className="flex h-full flex-col bg-[var(--color-zenith-cream)] relative">
      
      {/* Header */}
      <div className="px-6 pt-14 pb-4 bg-white shadow-sm z-10">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => onNavigate("convert")}
            className="w-10 h-10 rounded-full bg-[var(--color-zenith-gray-50)] flex items-center justify-center text-[var(--color-zenith-text-dark)]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-semibold text-[var(--color-zenith-text-dark)]">Selecione a moeda</h2>
          <div className="w-10 h-10"></div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-[var(--color-zenith-text-light)]" />
          </div>
          <input 
            type="text" 
            placeholder="Buscar moeda..." 
            className="w-full bg-[var(--color-zenith-gray-50)] rounded-2xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-zenith-navy)]/20 text-[var(--color-zenith-text-dark)] font-medium"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-2 pb-10">
        <div className="space-y-2">
          {coins.map((coin) => (
            <button 
              key={coin.code}
              className="w-full flex items-center justify-between p-4 bg-white rounded-2xl hover:bg-gray-50 active:bg-gray-100 transition-colors"
              onClick={() => onNavigate("convert")}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full ${coin.color} flex items-center justify-center ${coin.text} font-bold text-sm border border-black/5`}>
                  {coin.code}
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-base font-semibold text-[var(--color-zenith-text-dark)]">{coin.name}</span>
                  <span className="text-xs text-[var(--color-zenith-text-light)] font-medium">{coin.code}</span>
                </div>
              </div>
              <span className="text-lg font-bold text-[var(--color-zenith-text-light)]">{coin.symbol}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
