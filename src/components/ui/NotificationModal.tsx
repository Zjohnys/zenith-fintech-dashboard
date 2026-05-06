import { X, Bell, ShieldCheck, ArrowRightLeft, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationModal({ isOpen, onClose }: NotificationModalProps) {
  if (!isOpen) return null

  const notifications = [
    {
      id: 1,
      title: "Segurança Reforçada",
      desc: "Seu dispositivo foi reconhecido com sucesso.",
      time: "Agora mesmo",
      icon: <ShieldCheck className="w-5 h-5 text-green-600" />,
      bg: "bg-green-100"
    },
    {
      id: 2,
      title: "Dólar em Baixa",
      desc: "Aproveite a cotação do dólar a R$ 4,95 para converter seu saldo.",
      time: "Há 2 horas",
      icon: <ArrowRightLeft className="w-5 h-5 text-blue-600" />,
      bg: "bg-blue-100"
    },
    {
      id: 3,
      title: "Bem-vindo ao Zenith",
      desc: "Seu Bônus de Boas Vindas já está na sua conta!",
      time: "Há 1 dia",
      icon: <Sparkles className="w-5 h-5 text-purple-600" />,
      bg: "bg-purple-100"
    }
  ]

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex justify-end">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/20 backdrop-blur-sm" 
          onClick={onClose}
        ></motion.div>
        
        <motion.div 
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative bg-white w-full max-w-sm h-full shadow-2xl z-10 flex flex-col"
        >
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[var(--color-zenith-cyan)]/10 rounded-full flex items-center justify-center">
                <Bell className="w-5 h-5 text-[var(--color-zenith-cyan-dark)]" />
              </div>
              <h2 className="text-xl font-bold text-[var(--color-zenith-text-dark)]">Notificações</h2>
            </div>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {notifications.map((notif) => (
              <div key={notif.id} className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${notif.bg}`}>
                  {notif.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[var(--color-zenith-text-dark)]">{notif.title}</h4>
                  <p className="text-xs text-[var(--color-zenith-text-light)] mt-1">{notif.desc}</p>
                  <p className="text-[10px] text-gray-400 font-medium mt-2">{notif.time}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <button 
              onClick={onClose}
              className="w-full py-3 text-sm font-bold text-[var(--color-zenith-navy)] hover:text-slate-900 transition-colors"
            >
              Marcar todas como lidas
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
