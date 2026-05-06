"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useAppStore } from "@/store/useAppStore"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function RegisterPage() {
  const register = useAppStore((state) => state.register)
  const router = useRouter()
  
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    if (name && email) {
      register({ name, email })
      router.push("/dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-zenith-cream)] flex flex-col font-sans relative overflow-hidden">
      {/* Background Decorativo */}
      <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-[var(--color-zenith-pastel-blue)] rounded-full blur-[100px] opacity-40 pointer-events-none"></div>
      
      <div className="p-8">
        <Link href="/" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-zenith-text-dark)] shadow-sm hover:bg-gray-50 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 z-10">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-[var(--color-zenith-navy)]/5">
          <div className="flex items-center gap-2 mb-8 justify-center">
            <div className="w-10 h-10 bg-[var(--color-zenith-navy)] rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-xl">Z</span>
            </div>
            <span className="text-[var(--color-zenith-navy)] font-bold text-2xl tracking-tight">Zenith</span>
          </div>

          <h1 className="text-2xl font-bold text-[var(--color-zenith-text-dark)] mb-2 text-center">Crie sua conta</h1>
          <p className="text-[var(--color-zenith-text-light)] text-center mb-8">Ganhe R$ 5.000 de bônus inicial</p>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--color-zenith-text-dark)] mb-1">Nome completo</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="João Silva" 
                className="w-full bg-[var(--color-zenith-gray-50)] rounded-xl px-4 py-3 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-zenith-cyan)]/30 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-zenith-text-dark)] mb-1">E-mail</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com" 
                className="w-full bg-[var(--color-zenith-gray-50)] rounded-xl px-4 py-3 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-zenith-cyan)]/30 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-zenith-text-dark)] mb-1">Senha</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full bg-[var(--color-zenith-gray-50)] rounded-xl px-4 py-3 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-zenith-cyan)]/30 transition-all"
                required
              />
            </div>
            
            <div className="pt-2">
              <Button type="submit" size="lg" className="w-full rounded-xl shadow-lg shadow-[var(--color-zenith-cyan)]/20 py-6 text-base font-semibold">
                Começar agora
              </Button>
            </div>
          </form>

          <p className="text-center mt-6 text-sm text-[var(--color-zenith-text-light)]">
            Já tem conta? <Link href="/login" className="text-[var(--color-zenith-cyan)] font-semibold hover:underline">Entrar</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
