"use client"

import { useAppStore } from "@/store/useAppStore"
import { Building2, ShoppingBag, ArrowRightLeft, Search, Filter, History } from "lucide-react"

export default function HistoryPage() {
  const { transactions } = useAppStore()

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

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency
    }).format(value)
  }

  return (
    <div className="flex flex-col h-full gap-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[var(--color-zenith-text-dark)]">Histórico de Transações</h1>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white rounded-xl px-4 py-2 border border-gray-100 w-full md:w-64">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="Buscar..." 
              className="bg-transparent border-none outline-none text-sm w-full text-[var(--color-zenith-text-dark)]"
            />
          </div>
          <button className="bg-white p-2 rounded-xl border border-gray-100 text-gray-400 hover:text-[var(--color-zenith-text-dark)] transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100 flex-1">
        <div className="space-y-6">
          {transactions.length > 0 ? transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between group cursor-pointer hover:bg-gray-50 p-4 -mx-4 rounded-xl transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform ${getTransactionColor(tx.iconType)}`}>
                  {getTransactionIcon(tx.iconType)}
                </div>
                <div>
                  <p className="text-base font-semibold text-[var(--color-zenith-text-dark)]">{tx.title}</p>
                  <p className="text-sm text-[var(--color-zenith-text-light)]">
                    {new Date(tx.date).toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              <span className={`text-lg font-bold ${tx.amount > 0 ? 'text-[var(--color-zenith-navy)]' : 'text-[var(--color-zenith-text-dark)]'}`}>
                {tx.amount > 0 ? '+' : ''} {formatCurrency(tx.amount, tx.currency)}
              </span>
            </div>
          )) : (
            <div className="text-center py-20">
              <History className="w-16 h-16 mx-auto text-gray-200 mb-4" />
              <p className="text-lg font-medium text-gray-400">Nenhuma transação encontrada.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
