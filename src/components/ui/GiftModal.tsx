import { X, Gift, Copy, Share2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

interface GiftModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GiftModal({ isOpen, onClose }: GiftModalProps) {
  const [copied, setCopied] = useState(false)
  const inviteCode = "ZENITH-2026-VIP"

  if (!isOpen) return null

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
          onClick={onClose}
        ></motion.div>
        
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative bg-white rounded-[2rem] overflow-hidden w-full max-w-md shadow-2xl z-10"
        >
          {/* Header */}
          <div className="bg-gradient-to-br from-[var(--color-zenith-cyan)] to-[var(--color-zenith-cyan-dark)] p-8 text-center relative">
            <button onClick={onClose} className="absolute right-4 top-4 p-2 text-white/70 hover:text-white rounded-full hover:bg-white/10 transition-colors">
              <X className="w-5 h-5" />
            </button>
            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/30 shadow-lg">
              <Gift className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Convide Amigos</h3>
            <p className="text-white/90 text-sm">Ganhe até R$ 50,00 por cada amigo que abrir conta e fizer o primeiro depósito.</p>
          </div>

          <div className="p-6">
            <div className="bg-[var(--color-zenith-gray-50)] border border-gray-100 rounded-2xl p-4 text-center mb-6 relative">
              <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider block mb-2">Seu Código de Convite</span>
              <div className="flex items-center justify-center gap-2">
                <span className="text-xl font-black tracking-widest text-[var(--color-zenith-navy)]">{inviteCode}</span>
                <button 
                  onClick={handleCopy}
                  className="p-2 text-gray-400 hover:text-[var(--color-zenith-cyan)] rounded-lg transition-colors bg-white shadow-sm border border-gray-100"
                >
                  {copied ? <span className="text-xs font-bold text-green-500">Copiado!</span> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button 
              className="w-full flex items-center justify-center gap-2 py-4 bg-[var(--color-zenith-navy)] text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-[var(--color-zenith-navy)]/20"
              onClick={handleCopy}
            >
              <Share2 className="w-5 h-5" />
              Compartilhar Link
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
