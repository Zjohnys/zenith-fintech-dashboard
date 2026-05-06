"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ArrowUpDown, Info } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useAppStore, Currency } from "@/store/useAppStore"
import { useRouter } from "next/navigation"

// Mock rates base BRL
const rates: Record<Currency, number> = {
  BRL: 1,
  USD: 5.0, // 1 USD = 5 BRL
  EUR: 5.5, // 1 EUR = 5.5 BRL
}

export default function ConvertPage() {
  const { balances, convertCurrency } = useAppStore()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  const [fromCurrency, setFromCurrency] = useState<Currency>('BRL')
  const [toCurrency, setToCurrency] = useState<Currency>('USD')
  const [amountFrom, setAmountFrom] = useState<string>("1000")
  
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null;

  // Calculate rate
  // If from BRL to USD: 1 BRL = 1 / 5 USD = 0.2
  const rate = rates[fromCurrency] / rates[toCurrency]
  const amountTo = (parseFloat(amountFrom || "0") * rate).toFixed(2)

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency
    }).format(value)
  }

  const handleSwap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setAmountFrom(amountTo)
  }

  const handleConvert = () => {
    const fromVal = parseFloat(amountFrom)
    const toVal = parseFloat(amountTo)
    
    if (fromVal > 0 && fromVal <= balances[fromCurrency]) {
      const success = convertCurrency(fromCurrency, toCurrency, fromVal, toVal, rate)
      if (success) {
        router.push("/dashboard")
      }
    } else {
      alert("Saldo insuficiente ou valor inválido.")
    }
  }

  return (
    <div className="flex flex-col h-full md:items-center md:justify-center md:py-10">
      
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[calc(100vh-160px)] md:h-auto">
        
        {/* Header */}
        <div className="px-6 pt-8 pb-4 flex items-center justify-between border-b border-gray-50">
          <Link href="/dashboard" className="w-10 h-10 rounded-full bg-[var(--color-zenith-gray-50)] hover:bg-gray-200 transition-colors flex items-center justify-center text-[var(--color-zenith-text-dark)]">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h2 className="text-lg font-semibold text-[var(--color-zenith-text-dark)]">Converter Moeda</h2>
          <div className="w-10 h-10"></div> {/* Placeholder para centralizar título */}
        </div>

        <div className="flex-1 px-6 py-6 overflow-y-auto no-scrollbar bg-[var(--color-zenith-gray-50)]">
          
          {/* Quote Card */}
          <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm mb-6">
            <div className="flex flex-col">
              <span className="text-xs text-[var(--color-zenith-text-light)]">Cotação Atualizada</span>
              <span className="text-sm font-semibold text-[var(--color-zenith-text-dark)]">1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}</span>
            </div>
            <button className="text-xs font-semibold text-[var(--color-zenith-cyan)] bg-[var(--color-zenith-pastel-cyan)] px-3 py-1.5 rounded-full hover:bg-orange-100 transition-colors">
              Comparar
            </button>
          </div>

          {/* Conversion Inputs */}
          <div className="relative">
            {/* From Input */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-2 transition-all focus-within:ring-2 focus-within:ring-[var(--color-zenith-cyan)]/20">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-[var(--color-zenith-text-light)]">De</span>
                <span className="text-xs font-medium text-[var(--color-zenith-text-light)] bg-gray-50 px-2 py-1 rounded-md">
                  Saldo: {formatCurrency(balances[fromCurrency], fromCurrency)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <input 
                  type="number" 
                  value={amountFrom}
                  onChange={(e) => setAmountFrom(e.target.value)}
                  className="text-4xl font-bold text-[var(--color-zenith-text-dark)] bg-transparent border-none outline-none w-1/2"
                />
                <Link 
                  href="/dashboard/coin-selection?type=from"
                  className="flex items-center gap-2 bg-[var(--color-zenith-gray-50)] hover:bg-gray-100 transition-colors rounded-full pl-2 pr-4 py-2 shrink-0"
                >
                  <div className="w-8 h-8 rounded-full bg-[var(--color-zenith-pastel-blue)] flex items-center justify-center text-[var(--color-zenith-navy)] font-bold text-xs shadow-sm">
                    {fromCurrency}
                  </div>
                  <span className="text-sm font-semibold text-[var(--color-zenith-text-dark)]">{fromCurrency}</span>
                </Link>
              </div>
            </div>

            {/* Swap Button */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
              <button onClick={handleSwap} className="w-12 h-12 rounded-full bg-[var(--color-zenith-navy)] hover:bg-emerald-800 transition-colors flex items-center justify-center shadow-lg border-4 border-[var(--color-zenith-gray-50)] active:scale-95">
                <ArrowUpDown className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* To Input */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 transition-all focus-within:ring-2 focus-within:ring-[var(--color-zenith-cyan)]/20">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-[var(--color-zenith-text-light)]">Para</span>
                <span className="text-xs font-medium text-[var(--color-zenith-text-light)] bg-gray-50 px-2 py-1 rounded-md">
                  Saldo: {formatCurrency(balances[toCurrency], toCurrency)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <input 
                  type="text" 
                  value={amountTo}
                  readOnly
                  className="text-4xl font-bold text-[var(--color-zenith-cyan)] bg-transparent border-none outline-none w-1/2 opacity-80"
                />
                <Link 
                  href="/dashboard/coin-selection?type=to"
                  className="flex items-center gap-2 bg-[var(--color-zenith-gray-50)] hover:bg-gray-100 transition-colors rounded-full pl-2 pr-4 py-2 shrink-0"
                >
                  <div className="w-8 h-8 rounded-full bg-[var(--color-zenith-pastel-cyan)] flex items-center justify-center text-[var(--color-zenith-cyan-dark)] font-bold text-xs shadow-sm">
                    {toCurrency}
                  </div>
                  <span className="text-sm font-semibold text-[var(--color-zenith-text-dark)]">{toCurrency}</span>
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Info & CTA */}
        <div className="bg-white p-6 border-t border-gray-50 mt-auto">
          <div className="flex justify-between items-center mb-4 px-2">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-[var(--color-zenith-text-light)]" />
              <span className="text-sm font-medium text-[var(--color-zenith-text-light)]">Sem taxas adicionais</span>
            </div>
            <span className="text-sm font-medium text-[var(--color-zenith-navy)] bg-emerald-50 px-2 py-1 rounded-md">Grátis</span>
          </div>
          
          <Button onClick={handleConvert} size="lg" className="w-full text-base font-semibold py-6 rounded-2xl shadow-lg shadow-[var(--color-zenith-cyan)]/20 hover:shadow-[var(--color-zenith-cyan)]/40 transition-all">
            Confirmar Conversão
          </Button>
        </div>
        
      </div>
    </div>
  )
}
