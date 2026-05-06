"use client"

import { ChevronLeft, Search } from "lucide-react"
import Link from "next/link"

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

export default function CoinSelectionPage() {
  return (
    <div className="flex flex-col h-full md:items-center md:justify-center md:py-10">
      
      <div className="w-full max-w-md bg-white md:rounded-[2.5rem] shadow-sm md:border border-gray-100 overflow-hidden flex flex-col h-[calc(100vh-160px)] md:h-auto md:max-h-[800px]">
        
        {/* Header */}
        <div className="px-6 pt-8 pb-4 bg-white shadow-sm z-10 border-b border-gray-50">
          <div className="flex items-center justify-between mb-6">
            <Link 
              href="/dashboard/convert"
              className="w-10 h-10 rounded-full bg-[var(--color-zenith-gray-50)] hover:bg-gray-200 transition-colors flex items-center justify-center text-[var(--color-zenith-text-dark)]"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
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
              className="w-full bg-[var(--color-zenith-gray-50)] rounded-2xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-zenith-navy)]/20 text-[var(--color-zenith-text-dark)] font-medium transition-all"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 bg-[var(--color-zenith-gray-50)]">
          <div className="space-y-3">
            {coins.map((coin) => (
              <Link 
                key={coin.code}
                href="/dashboard/convert"
                className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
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
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
