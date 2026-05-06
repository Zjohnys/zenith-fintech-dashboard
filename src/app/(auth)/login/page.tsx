"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useAppStore } from "@/store/useAppStore"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LoginPage() {
  const login = useAppStore((state) => state.login)
  const router = useRouter()
  const [email, setEmail] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock login, no real validation since there's no backend
    if (email) {
      // Create a mock user or use the email as name for simplicity if we don't know the name
      login({ name: email.split('@')[0], email })
      router.push("/dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-zenith-cream)] flex flex-col font-sans relative overflow-hidden">
      {/* Background Decorativo */}
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-[var(--color-zenith-pastel-cyan)] rounded-full blur-[100px] opacity-40 pointer-events-none"></div>
      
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

          <h1 className="text-2xl font-bold text-[var(--color-zenith-text-dark)] mb-2 text-center">Bem-vindo de volta</h1>
          <p className="text-[var(--color-zenith-text-light)] text-center mb-8">Acesse sua conta internacional</p>

          <form onSubmit={handleLogin} className="space-y-4">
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
                Entrar
              </Button>
            </div>
          </form>

          <p className="text-center mt-6 text-sm text-[var(--color-zenith-text-light)]">
            Ainda não tem conta? <Link href="/register" className="text-[var(--color-zenith-cyan)] font-semibold hover:underline">Criar conta</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
