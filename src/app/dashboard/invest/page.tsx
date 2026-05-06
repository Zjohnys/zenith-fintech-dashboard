"use client"

import { useAppStore } from "@/store/useAppStore"
import { TrendingUp, PieChart, ShieldCheck, ArrowUpRight } from "lucide-react"
import { useState } from "react"
import { InvestModal } from "@/components/ui/InvestModal"

export default function InvestPage() {
  const { user, investedBalance } = useAppStore()
  const [isInvestOpen, setIsInvestOpen] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState("")

  const openInvestModal = (asset: string) => {
    setSelectedAsset(asset)
    setIsInvestOpen(true)
  }

  if (!user) return null

  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-zenith-text-dark)]">Investimentos Internacionais</h1>
          <p className="text-[var(--color-zenith-text-light)] mt-1">Multiplique seu patrimônio em dólar com as melhores opções globais.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex flex-col items-end">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Total Investido</span>
            <span className="font-bold text-[var(--color-zenith-text-dark)]">US$ {investedBalance.toFixed(2)}</span>
          </div>
          <button 
            onClick={() => openInvestModal("Ativos Globais")}
            className="flex items-center gap-2 bg-[var(--color-zenith-cyan)] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[var(--color-zenith-cyan-dark)] transition-colors shadow-lg shadow-[var(--color-zenith-cyan)]/20"
          >
            Explorar Ativos
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Hero Banner */}
          <div className="bg-gradient-to-r from-emerald-900 to-[var(--color-zenith-navy)] rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl">
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 md:w-2/3">
              <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md mb-4 inline-block">Novidade</span>
              <h2 className="text-3xl font-bold mb-4">Renda Fixa Global a 5,5% a.a.</h2>
              <p className="text-white/80 mb-6">Proteja seu capital da inflação com títulos do Tesouro Americano (Bonds) direto pelo app.</p>
              <button 
                onClick={() => openInvestModal("Renda Fixa Global (Bonds)")}
                className="bg-white text-[var(--color-zenith-navy)] px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-transform shadow-md"
              >
                Conhecer Títulos
              </button>
            </div>
            {/* Chart Graphic Decorative */}
            <div className="hidden md:flex absolute right-8 bottom-8 items-end gap-2 opacity-60">
              <div className="w-4 h-12 bg-white/40 rounded-t-sm"></div>
              <div className="w-4 h-20 bg-white/60 rounded-t-sm"></div>
              <div className="w-4 h-32 bg-white/80 rounded-t-sm"></div>
              <div className="w-4 h-40 bg-white rounded-t-sm relative">
                <div className="absolute -top-3 -right-3">
                  <ArrowUpRight className="w-8 h-8 text-[var(--color-zenith-cyan)] drop-shadow-md" />
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xl font-bold text-[var(--color-zenith-text-dark)] mb-4">Categorias de Investimento</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                onClick={() => openInvestModal("Ações (Stocks)")}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-[var(--color-zenith-text-dark)] text-lg">Ações (Stocks)</h4>
                  <p className="text-sm text-[var(--color-zenith-text-light)] mt-1">Invista nas maiores empresas do mundo (Apple, Amazon, Tesla).</p>
                </div>
              </div>
              
              <div 
                onClick={() => openInvestModal("ETFs Globais")}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                  <PieChart className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-[var(--color-zenith-text-dark)] text-lg">ETFs</h4>
                  <p className="text-sm text-[var(--color-zenith-text-light)] mt-1">Diversificação instantânea com baixo custo e gestão passiva.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="flex flex-col gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-[var(--color-zenith-text-dark)] mb-4">Perfil do Investidor</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full border-4 border-[var(--color-zenith-navy)] flex items-center justify-center font-bold text-[var(--color-zenith-navy)]">
                Mod
              </div>
              <div>
                <p className="font-semibold text-[var(--color-zenith-text-dark)]">Moderado</p>
                <p className="text-xs text-[var(--color-zenith-text-light)]">Atualizado em 12/2023</p>
              </div>
            </div>
            <button className="w-full text-sm font-semibold text-[var(--color-zenith-cyan)] hover:text-[var(--color-zenith-cyan-dark)] transition-colors">
              Refazer teste de perfil
            </button>
          </div>

          <div className="bg-[var(--color-zenith-gray-50)] p-6 rounded-2xl border border-gray-100">
            <ShieldCheck className="w-8 h-8 text-[var(--color-zenith-navy)] mb-3" />
            <h4 className="font-bold text-[var(--color-zenith-text-dark)] mb-2">Segurança SIPC</h4>
            <p className="text-sm text-[var(--color-zenith-text-light)]">Seus investimentos estão protegidos em até $500.000 pelo Securities Investor Protection Corporation (SIPC) dos EUA.</p>
          </div>
        </div>

      </div>

      <InvestModal 
        isOpen={isInvestOpen} 
        onClose={() => setIsInvestOpen(false)} 
        assetName={selectedAsset} 
      />
    </div>
  )
}
