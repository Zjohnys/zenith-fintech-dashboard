"use client"

import { CreditCard, Lock, Eye, EyeOff, Plus, Sparkles, Unlock, Info, X, Trash2 } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface CardData {
  id: string;
  type: 'Virtual' | 'Físico';
  numberMasked: string;
  numberFull: string;
  cvv: string;
  validity: string;
  colorFrom: string;
  colorTo: string;
  isBlocked: boolean;
  theme: 'blue' | 'cyan' | 'purple' | 'navy';
}

export default function CardsPage() {
  const { user } = useAppStore()
  
  // States
  const [showVirtualData, setShowVirtualData] = useState<Record<string, boolean>>({})
  const [detailsModalOpen, setDetailsModalOpen] = useState<CardData | null>(null)
  
  const [cards, setCards] = useState<CardData[]>([
    {
      id: "1",
      type: "Virtual",
      numberMasked: "•••• •••• •••• 8831",
      numberFull: "4532 1120 9045 8831",
      cvv: "321",
      validity: "12/29",
      colorFrom: "from-blue-500",
      colorTo: "to-indigo-600",
      isBlocked: false,
      theme: "blue"
    },
    {
      id: "2",
      type: "Físico",
      numberMasked: "•••• •••• •••• 4209",
      numberFull: "4532 1120 9045 4209",
      cvv: "•••",
      validity: "05/28",
      colorFrom: "from-[var(--color-zenith-cyan)]",
      colorTo: "to-[var(--color-zenith-cyan-dark)]",
      isBlocked: false,
      theme: "cyan"
    }
  ])

  if (!user) return null

  const toggleVirtualData = (id: string) => {
    setShowVirtualData(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleBlock = (id: string) => {
    setCards(cards.map(c => c.id === id ? { ...c, isBlocked: !c.isBlocked } : c))
  }

  const generateNewCard = () => {
    const randomLast4 = Math.floor(1000 + Math.random() * 9000)
    const newCard: CardData = {
      id: Math.random().toString(),
      type: "Virtual",
      numberMasked: `•••• •••• •••• ${randomLast4}`,
      numberFull: `4532 1120 ${Math.floor(1000 + Math.random() * 9000)} ${randomLast4}`,
      cvv: Math.floor(100 + Math.random() * 900).toString(),
      validity: "10/30",
      colorFrom: "from-purple-500",
      colorTo: "to-pink-600",
      isBlocked: false,
      theme: "purple"
    }
    setCards([...cards, newCard])
  }

  const deleteCard = (id: string) => {
    setCards(cards.filter(c => c.id !== id))
    setDetailsModalOpen(null)
  }

  const getThemeClasses = (theme: string, isBlocked: boolean) => {
    if (isBlocked) return "from-gray-400 to-gray-500 grayscale opacity-80"
    if (theme === 'blue') return "from-blue-500 to-indigo-600"
    if (theme === 'cyan') return "from-[var(--color-zenith-cyan)] to-[var(--color-zenith-cyan-dark)]"
    if (theme === 'purple') return "from-purple-500 to-pink-600"
    if (theme === 'navy') return "from-[var(--color-zenith-navy)] to-slate-800"
    return "from-blue-500 to-indigo-600"
  }

  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--color-zenith-text-dark)]">Meus Cartões</h1>
        <button 
          onClick={generateNewCard}
          className="flex items-center gap-2 bg-[var(--color-zenith-navy)] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors shadow-lg shadow-[var(--color-zenith-navy)]/20"
        >
          <Plus className="w-4 h-4" />
          Novo Cartão
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map(card => {
          const isShowData = showVirtualData[card.id]
          const isBlocked = card.isBlocked
          
          return (
            <div key={card.id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col justify-between min-h-[320px]">
              <div className="flex justify-between items-start">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${card.type === 'Virtual' ? 'bg-blue-50 text-blue-500' : 'bg-orange-50 text-[var(--color-zenith-cyan)]'}`}>
                  <CreditCard className="w-6 h-6" />
                </div>
                <div className="flex gap-2">
                  {isBlocked && (
                    <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Bloqueado
                    </span>
                  )}
                  <span className={`${card.type === 'Virtual' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-[var(--color-zenith-cyan-dark)]'} text-xs font-bold px-3 py-1 rounded-full`}>
                    {card.type}
                  </span>
                </div>
              </div>
              
              <div className="relative h-48 w-full mt-4 transform transition-transform hover:-translate-y-1">
                <div className={`absolute inset-0 bg-gradient-to-br ${getThemeClasses(card.theme, isBlocked)} rounded-2xl shadow-lg p-6 flex flex-col justify-between text-white transition-all`}>
                  <div className="flex justify-between items-start">
                    <span className="font-bold tracking-widest text-lg">ZENITH</span>
                    {card.type === 'Virtual' && <Sparkles className="w-6 h-6 text-white/50" />}
                  </div>
                  <div>
                    <p className="text-white/90 text-sm font-medium tracking-widest mb-2 font-mono">
                      {isShowData ? card.numberFull : card.numberMasked}
                    </p>
                    <div className="flex justify-between items-end">
                      <div className="flex gap-4">
                        <div>
                          <p className="text-[10px] text-white/60 mb-1 uppercase tracking-wider">Titular</p>
                          <p className="font-medium text-sm truncate max-w-[90px] uppercase">{user.name}</p>
                        </div>
                        {isShowData && (
                          <>
                            <div>
                              <p className="text-[10px] text-white/60 mb-1 uppercase tracking-wider">Val</p>
                              <p className="font-medium text-sm">{card.validity}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-white/60 mb-1 uppercase tracking-wider">CVV</p>
                              <p className="font-medium text-sm">{card.cvv}</p>
                            </div>
                          </>
                        )}
                      </div>
                      <div className="w-10 h-6 bg-white/20 rounded-md backdrop-blur-sm flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-red-500/80 -mr-2 relative z-10"></div>
                        <div className="w-4 h-4 rounded-full bg-yellow-400/80"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-between gap-3">
                {card.type === 'Virtual' && (
                  <button 
                    onClick={() => toggleVirtualData(card.id)}
                    disabled={isBlocked}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-sm font-semibold text-[var(--color-zenith-text-dark)] transition-colors"
                  >
                    {isShowData ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    {isShowData ? "Ocultar" : "Ver Dados"}
                  </button>
                )}
                
                <button 
                  onClick={() => toggleBlock(card.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-colors ${isBlocked ? 'bg-green-50 text-green-600 hover:bg-green-100' : 'bg-red-50 text-red-600 hover:bg-red-100'}`}
                >
                  {isBlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  {isBlocked ? "Desbloquear" : "Bloquear"}
                </button>

                <button 
                  onClick={() => setDetailsModalOpen(card)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-semibold text-[var(--color-zenith-navy)] transition-colors"
                >
                  <Info className="w-4 h-4" />
                  Detalhes
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {detailsModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
              onClick={() => setDetailsModalOpen(null)}
            ></motion.div>
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl z-10"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-[var(--color-zenith-text-dark)]">Detalhes do Cartão</h3>
                <button onClick={() => setDetailsModalOpen(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-500 text-sm">Status</span>
                  <span className={`font-bold text-sm ${detailsModalOpen.isBlocked ? 'text-red-500' : 'text-green-500'}`}>
                    {detailsModalOpen.isBlocked ? 'Bloqueado' : 'Ativo'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-500 text-sm">Tipo</span>
                  <span className="font-bold text-sm text-[var(--color-zenith-text-dark)]">{detailsModalOpen.type}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-500 text-sm">Vencimento da Fatura</span>
                  <span className="font-bold text-sm text-[var(--color-zenith-text-dark)]">Dia 10</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-500 text-sm">Limite Disponível</span>
                  <span className="font-bold text-sm text-[var(--color-zenith-cyan-dark)]">R$ 15.000,00</span>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button 
                  onClick={() => deleteCard(detailsModalOpen.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Excluir
                </button>
                <button 
                  onClick={() => setDetailsModalOpen(null)}
                  className="flex-1 bg-[var(--color-zenith-navy)] text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
                >
                  Fechar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
