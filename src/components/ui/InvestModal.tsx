import { useState } from "react"
import { useAppStore, Currency } from "@/store/useAppStore"
import { X, TrendingUp, CheckCircle2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface InvestModalProps {
  isOpen: boolean;
  onClose: () => void;
  assetName: string;
}

export function InvestModal({ isOpen, onClose, assetName }: InvestModalProps) {
  const [amount, setAmount] = useState("")
  const [currency, setCurrency] = useState<Currency>("USD")
  const { buyInvestment, balances } = useAppStore()
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  if (!isOpen) return null

  const handleInvest = () => {
    setError("")
    const val = parseFloat(amount.replace(/\./g, '').replace(',', '.'))
    if (isNaN(val) || val <= 0) {
      setError("Insira um valor válido.")
      return
    }

    if (balances[currency] < val) {
      setError(`Saldo insuficiente em ${currency}. Seu saldo é ${balances[currency].toFixed(2)}`)
      return
    }

    const success = buyInvestment(val, assetName, currency)
    if (success) {
      setIsSuccess(true)
      setTimeout(() => {
        setIsSuccess(false)
        setAmount("")
        onClose()
      }, 2500)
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
          className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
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
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-zenith-text-dark)] mb-2">Ordem Executada!</h3>
              <p className="text-[var(--color-zenith-text-light)]">Seu investimento em <strong>{assetName}</strong> foi concluído com sucesso.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-zenith-text-dark)]">Investir</h3>
                  <p className="text-sm text-[var(--color-zenith-text-light)] truncate max-w-[200px]">{assetName}</p>
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-[var(--color-zenith-text-light)] mb-2">Moeda de Pagamento</label>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <button 
                    onClick={() => setCurrency('USD')}
                    className={`py-2 rounded-xl text-sm font-bold border transition-all ${currency === 'USD' ? 'border-[var(--color-zenith-cyan)] bg-[var(--color-zenith-cyan)]/10 text-[var(--color-zenith-cyan-dark)]' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                  >
                    USD (US$ {balances.USD.toFixed(2)})
                  </button>
                  <button 
                    onClick={() => setCurrency('BRL')}
                    className={`py-2 rounded-xl text-sm font-bold border transition-all ${currency === 'BRL' ? 'border-[var(--color-zenith-cyan)] bg-[var(--color-zenith-cyan)]/10 text-[var(--color-zenith-cyan-dark)]' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                  >
                    BRL (R$ {balances.BRL.toFixed(2)})
                  </button>
                </div>

                <label className="block text-sm font-medium text-[var(--color-zenith-text-light)] mb-2">Valor a investir</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">{currency === 'USD' ? 'US$' : 'R$'}</span>
                  <input 
                    type="text" 
                    value={amount}
                    onChange={formatInput}
                    placeholder="0,00"
                    className="w-full bg-[var(--color-zenith-gray-50)] border border-gray-200 rounded-xl py-4 pl-14 pr-4 text-xl font-bold text-[var(--color-zenith-text-dark)] focus:outline-none focus:ring-2 focus:ring-[var(--color-zenith-cyan)]"
                  />
                </div>
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-500">Taxa de corretagem</span>
                  <span className="font-semibold text-green-600">Zero</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Liquidação</span>
                  <span className="font-semibold text-gray-700">Imediata</span>
                </div>
              </div>

              <button 
                onClick={handleInvest}
                disabled={!amount || amount === "0,00"}
                className="w-full flex items-center justify-center gap-2 bg-[var(--color-zenith-navy)] text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[var(--color-zenith-navy)]/20"
              >
                Confirmar Investimento
              </button>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
