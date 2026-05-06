"use client"

import { Card } from "@/components/ui/card"
import { Plus, ArrowUpRight, ArrowDownLeft, Sparkles, Building2, ShoppingBag, ArrowRightLeft } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useAppStore } from "@/store/useAppStore"
import { useEffect, useState } from "react"
import { DepositModal } from "@/components/ui/DepositModal"
import { ReceiveModal } from "@/components/ui/ReceiveModal"

const formatCurrency = (value: number, currency: string) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: currency
  }).format(value)
}

export default function DashboardPage() {
  const { user, balances, transactions } = useAppStore()
  const [mounted, setMounted] = useState(false)
  const [isDepositOpen, setIsDepositOpen] = useState(false)
  const [isReceiveOpen, setIsReceiveOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !user) return null

  // Mock icons for transactions based on type
  const getTransactionIcon = (type: string) => {
    switch(type) {
      case 'bank': return <Building2 className="w-6 h-6 text-purple-700" />;
      case 'merchant': return <ShoppingBag className="w-6 h-6 text-orange-700" />;
      case 'conversion': return <ArrowRightLeft className="w-6 h-6 text-blue-700" />;
      default: return <Building2 className="w-6 h-6 text-purple-700" />;
    }
  }

  const getTransactionColor = (type: string) => {
    switch(type) {
      case 'bank': return 'bg-purple-100';
      case 'merchant': return 'bg-orange-100';
      case 'conversion': return 'bg-blue-100';
      default: return 'bg-gray-100';
    }
  }

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      {/* Saldo Principal */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[var(--color-zenith-navy)] rounded-[2rem] p-6 md:p-10 text-white shadow-xl shadow-[var(--color-zenith-navy)]/20 relative overflow-hidden"
      >
        <div className="absolute -right-10 -top-10 w-40 h-40 md:w-64 md:h-64 bg-white/5 rounded-full blur-2xl md:blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-white/70 text-sm md:text-base font-medium mb-1">Saldo em Real</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{formatCurrency(balances.BRL, 'BRL')}</h2>
          </div>
          
          <div className="flex items-center gap-3 md:gap-4">
            <button onClick={() => setIsDepositOpen(true)} className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors backdrop-blur-md border border-white/5">
                <Plus className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <span className="text-xs md:text-sm font-medium text-white/90">Depósito</span>
            </button>
            <Link href="/dashboard/convert" className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[var(--color-zenith-cyan)] flex items-center justify-center shadow-lg shadow-[var(--color-zenith-cyan)]/30 group-hover:bg-[var(--color-zenith-cyan-dark)] transition-colors">
                <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <span className="text-xs md:text-sm font-medium text-white/90">Converter</span>
            </Link>
            <button onClick={() => setIsReceiveOpen(true)} className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors backdrop-blur-md border border-white/5">
                <ArrowDownLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <span className="text-xs md:text-sm font-medium text-white/90">Receber</span>
            </button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* Coluna Esquerda: Moedas e Transações */}
        <div className="lg:col-span-2 flex flex-col gap-6 md:gap-8">
          
          {/* Suas moedas */}
          <div>
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-xl font-semibold text-[var(--color-zenith-text-dark)]">Suas moedas</h3>
              <button className="text-sm font-medium text-[var(--color-zenith-cyan)] hover:text-[var(--color-zenith-cyan-dark)] transition-colors">Ver todas</button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Card className="rounded-2xl p-5 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-zenith-pastel-blue)] flex items-center justify-center text-[var(--color-zenith-navy)] font-bold text-sm">
                    US
                  </div>
                  <span className="text-base font-medium text-[var(--color-zenith-text-light)]">Dólar</span>
                </div>
                <p className="text-2xl font-bold text-[var(--color-zenith-text-dark)]">{formatCurrency(balances.USD, 'USD')}</p>
              </Card>
              
              <Card className="rounded-2xl p-5 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-zenith-pastel-indigo)] flex items-center justify-center text-[var(--color-zenith-cyan-dark)] font-bold text-sm">
                    EU
                  </div>
                  <span className="text-base font-medium text-[var(--color-zenith-text-light)]">Euro</span>
                </div>
                <p className="text-2xl font-bold text-[var(--color-zenith-text-dark)]">{formatCurrency(balances.EUR, 'EUR')}</p>
              </Card>

              {/* Botão para adicionar nova moeda */}
              <Link href="/dashboard/coin-selection" className="hidden md:flex rounded-2xl border-2 border-dashed border-gray-200 p-5 flex-col items-center justify-center text-gray-400 hover:text-[var(--color-zenith-cyan)] hover:border-[var(--color-zenith-cyan)] hover:bg-orange-50/50 transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center mb-2">
                  <Plus className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">Nova moeda</span>
              </Link>
            </div>
          </div>

          {/* Histórico */}
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-end mb-6">
              <h3 className="text-xl font-semibold text-[var(--color-zenith-text-dark)]">Histórico recente</h3>
              <button className="text-sm font-medium text-[var(--color-zenith-text-light)] hover:text-[var(--color-zenith-text-dark)] transition-colors">Ver tudo</button>
            </div>
            
            <div className="space-y-6">
              {transactions.length > 0 ? transactions.slice(0,5).map((tx) => (
                <div key={tx.id} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform ${getTransactionColor(tx.iconType)}`}>
                      {getTransactionIcon(tx.iconType)}
                    </div>
                    <div>
                      <p className="text-base font-semibold text-[var(--color-zenith-text-dark)]">{tx.title}</p>
                      <p className="text-sm text-[var(--color-zenith-text-light)]">{new Date(tx.date).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                  <span className={`text-base font-bold ${tx.amount > 0 ? 'text-[var(--color-zenith-navy)]' : 'text-[var(--color-zenith-text-dark)]'}`}>
                    {tx.amount > 0 ? '+' : ''} {formatCurrency(tx.amount, tx.currency)}
                  </span>
                </div>
              )) : (
                <p className="text-center text-gray-400 py-4">Nenhuma transação ainda.</p>
              )}
            </div>
          </div>
        </div>

        {/* Coluna Direita: Cartão */}
        <div className="flex flex-col gap-6 md:gap-8">
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold text-[var(--color-zenith-text-dark)] mb-6">Seu Cartão</h3>
            
            <div className="relative h-48 md:h-56 w-full max-w-sm mx-auto">
              {/* Cartão Verde (trás) */}
              <div className="absolute top-4 right-0 left-6 h-full bg-[var(--color-zenith-navy)] rounded-2xl opacity-60 transform rotate-3 transition-transform hover:rotate-6"></div>
              {/* Cartão Laranja (frente) */}
              <div className="absolute top-0 right-4 left-0 h-full bg-gradient-to-br from-[var(--color-zenith-cyan)] to-[var(--color-zenith-cyan-dark)] rounded-2xl shadow-xl p-6 flex flex-col justify-between text-white transition-transform hover:-translate-y-2 hover:shadow-2xl">
                <div className="flex justify-between items-start">
                  <span className="font-bold tracking-widest text-lg">ZENITH</span>
                  <Sparkles className="w-6 h-6 text-white/50" />
                </div>
                <div>
                  <p className="text-white/80 text-sm md:text-base font-medium tracking-widest mb-2">•••• •••• •••• 4209</p>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-white/60 mb-1 uppercase tracking-wider">Titular</p>
                      <p className="font-medium text-sm md:text-base truncate max-w-[150px]">{user.name}</p>
                    </div>
                    <div className="w-10 h-6 bg-white/20 rounded-md backdrop-blur-sm flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-red-500/80 -mr-2 relative z-10"></div>
                      <div className="w-4 h-4 rounded-full bg-yellow-400/80"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-between gap-2">
              <button className="flex-1 py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-[var(--color-zenith-text-dark)] transition-colors">
                Bloquear
              </button>
              <button className="flex-1 py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-[var(--color-zenith-text-dark)] transition-colors">
                Detalhes
              </button>
            </div>
          </div>
        </div>

      </div>

      <DepositModal isOpen={isDepositOpen} onClose={() => setIsDepositOpen(false)} />
      <ReceiveModal isOpen={isReceiveOpen} onClose={() => setIsReceiveOpen(false)} />
    </div>
  )
}
