import { useState } from "react"
import { useAppStore } from "@/store/useAppStore"
import { X, DollarSign, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DepositModal({ isOpen, onClose }: DepositModalProps) {
  const [amount, setAmount] = useState("")
  const { depositBRL } = useAppStore()
  const [isSuccess, setIsSuccess] = useState(false)

  if (!isOpen) return null

  const handleDeposit = () => {
    const val = parseFloat(amount.replace(/\./g, '').replace(',', '.'))
    if (!isNaN(val) && val > 0) {
      depositBRL(val)
      setIsSuccess(true)
      setTimeout(() => {
        setIsSuccess(false)
        setAmount("")
        onClose()
      }, 2000)
    }
  }

  const formatInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value === '') {
      setAmount('')
      return
    }
    const numberValue = parseInt(value, 10) / 100
    setAmount(numberValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }))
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
          
          {isSuccess ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-4">
                <DollarSign className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-zenith-text-dark)] mb-2">Depósito Recebido!</h3>
              <p className="text-[var(--color-zenith-text-light)]">O valor foi adicionado ao seu saldo.</p>
            </div>
          ) : (
            <>
              <h3 className="text-xl font-bold text-[var(--color-zenith-text-dark)] mb-6">Adicionar Saldo via PIX</h3>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-[var(--color-zenith-text-light)] mb-2">Valor do depósito</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">R$</span>
                  <input 
                    type="text" 
                    value={amount}
                    onChange={formatInput}
                    placeholder="0,00"
                    className="w-full bg-[var(--color-zenith-gray-50)] border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-xl font-bold text-[var(--color-zenith-text-dark)] focus:outline-none focus:ring-2 focus:ring-[var(--color-zenith-cyan)]"
                  />
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
                <p className="text-sm text-blue-800">
                  <span className="font-semibold">Simulação de PIX:</span> Para fins de teste, o saldo entrará instantaneamente na sua conta Zenith após confirmar.
                </p>
              </div>

              <button 
                onClick={handleDeposit}
                disabled={!amount || amount === "0,00"}
                className="w-full flex items-center justify-center gap-2 bg-[var(--color-zenith-navy)] text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[var(--color-zenith-navy)]/20"
              >
                Gerar Chave PIX
                <ArrowRight className="w-5 h-5" />
              </button>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
