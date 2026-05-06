import { useAppStore } from "@/store/useAppStore"
import { X, Copy, QrCode, CheckCircle2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

interface ReceiveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReceiveModal({ isOpen, onClose }: ReceiveModalProps) {
  const { user } = useAppStore()
  const [copied, setCopied] = useState(false)

  if (!isOpen || !user) return null

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
          className="relative bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl z-10"
        >
          <button onClick={onClose} className="absolute right-4 top-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
          
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-[var(--color-zenith-cyan)]/10 text-[var(--color-zenith-cyan-dark)] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <QrCode className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-zenith-text-dark)] mb-1">Receber Transferência</h3>
            <p className="text-sm text-[var(--color-zenith-text-light)]">Compartilhe seus dados para receber dinheiro</p>
          </div>

          <div className="bg-[var(--color-zenith-gray-50)] rounded-2xl p-5 mb-6 space-y-4 border border-gray-100">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Nome Completo</p>
              <p className="font-bold text-[var(--color-zenith-text-dark)]">{user.name}</p>
            </div>
            
            <div className="flex items-center justify-between group">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Chave PIX (E-mail)</p>
                <p className="font-bold text-[var(--color-zenith-text-dark)]">{user.email}</p>
              </div>
              <button 
                onClick={() => handleCopy(user.email)}
                className="p-2 text-gray-400 hover:text-[var(--color-zenith-cyan)] hover:bg-white rounded-lg transition-all"
                title="Copiar"
              >
                {copied ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>

            <div className="pt-3 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Banco</p>
                  <p className="font-bold text-[var(--color-zenith-text-dark)]">380 - Zenith</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Agência</p>
                  <p className="font-bold text-[var(--color-zenith-text-dark)]">0001</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Conta Corrente</p>
                  <p className="font-bold text-[var(--color-zenith-text-dark)]">1928374-5</p>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full py-4 bg-[var(--color-zenith-gray-100)] text-[var(--color-zenith-text-dark)] font-bold rounded-xl hover:bg-gray-200 transition-colors"
          >
            Fechar
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
