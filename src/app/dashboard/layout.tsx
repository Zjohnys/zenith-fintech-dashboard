"use client"

import { Home, CreditCard, LineChart, History, Plus, ArrowUpRight, ArrowDownLeft, Gift, Bell, Search, Menu, X, LogOut } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { useAppStore } from "@/store/useAppStore"
import { GiftModal } from "@/components/ui/GiftModal"
import { NotificationModal } from "@/components/ui/NotificationModal"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isGiftOpen, setIsGiftOpen] = useState(false)
  const [isNotifOpen, setIsNotifOpen] = useState(false)
  
  const user = useAppStore((state) => state.user)
  const logout = useAppStore((state) => state.logout)
  
  // Mounted state to avoid hydration mismatch
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (!useAppStore.getState().user) {
      router.push("/login")
    }
  }, [router])

  if (!mounted || !user) return null; // Avoid rendering until auth check is done

  const navItems = [
    { name: "Home", href: "/dashboard", icon: Home },
    { name: "Converter", href: "/dashboard/convert", icon: ArrowUpRight },
    { name: "Cartão", href: "/dashboard/cards", icon: CreditCard },
    { name: "Investir", href: "/dashboard/invest", icon: LineChart },
    { name: "Histórico", href: "/dashboard/history", icon: History },
  ]

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="flex h-screen bg-[var(--color-zenith-gray-50)] overflow-hidden font-sans">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-100 h-full">
        <div className="p-6 flex items-center gap-2 mb-6">
          <div className="w-10 h-10 bg-[var(--color-zenith-navy)] rounded-xl flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-xl">Z</span>
          </div>
          <span className="text-[var(--color-zenith-navy)] font-bold text-2xl tracking-tight">Zenith</span>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                  ? "bg-[var(--color-zenith-navy)] text-white shadow-md shadow-[var(--color-zenith-navy)]/20" 
                  : "text-[var(--color-zenith-text-light)] hover:bg-gray-50 hover:text-[var(--color-zenith-text-dark)]"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 mt-auto">
          <div className="bg-[var(--color-zenith-gray-50)] rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-full bg-[var(--color-zenith-pastel-cyan)] border border-white shadow-sm flex items-center justify-center shrink-0">
                <span className="text-[var(--color-zenith-cyan-dark)] font-bold text-lg uppercase">{user.name.charAt(0)}</span>
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs text-[var(--color-zenith-text-light)]">Sua conta</span>
                <span className="text-sm font-semibold text-[var(--color-zenith-text-dark)] truncate">{user.name}</span>
              </div>
            </div>
            <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 transition-colors" title="Sair">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
        
        {/* Top Header (Mobile & Desktop) */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-10 shrink-0">
          <div className="flex items-center gap-4">
            {/* Mobile Logo / Menu Toggle */}
            <div className="md:hidden flex items-center gap-2">
              <div className="w-8 h-8 bg-[var(--color-zenith-navy)] rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-bold">Z</span>
              </div>
            </div>
            
            {/* Desktop Search */}
            <div className="hidden md:flex items-center bg-[var(--color-zenith-gray-50)] rounded-full px-4 py-2 border border-gray-100 focus-within:border-[var(--color-zenith-cyan)]/30 focus-within:ring-2 focus-within:ring-[var(--color-zenith-cyan)]/10 transition-all w-80">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Pesquisar..." 
                className="bg-transparent border-none outline-none text-sm w-full text-[var(--color-zenith-text-dark)] placeholder-gray-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setIsGiftOpen(true)} className="w-10 h-10 rounded-full bg-[var(--color-zenith-gray-50)] flex items-center justify-center text-[var(--color-zenith-text-dark)] hover:bg-gray-100 transition-colors">
              <Gift className="w-5 h-5" />
            </button>
            <button onClick={() => setIsNotifOpen(true)} className="w-10 h-10 rounded-full bg-[var(--color-zenith-gray-50)] flex items-center justify-center text-[var(--color-zenith-text-dark)] relative hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[var(--color-zenith-cyan)] rounded-full border border-white"></span>
            </button>
            {/* Mobile Profile Avatar */}
            <div className="md:hidden w-10 h-10 rounded-full bg-[var(--color-zenith-pastel-cyan)] border border-white shadow-sm flex items-center justify-center ml-2 relative group">
              <span className="text-[var(--color-zenith-cyan-dark)] font-bold text-lg uppercase">{user.name.charAt(0)}</span>
              {/* Simplistic mobile logout */}
              <button onClick={handleLogout} className="absolute -bottom-10 right-0 bg-white shadow-md border rounded-md px-3 py-1 text-sm text-red-500 hidden group-hover:block">Sair</button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar bg-[var(--color-zenith-gray-50)]">
          <div className="max-w-7xl mx-auto p-4 md:p-8 pb-24 md:pb-8">
            {children}
          </div>
        </div>

        {/* Mobile Bottom Navigation */}
        <div className="md:hidden absolute bottom-0 inset-x-0 bg-white border-t border-gray-100 px-6 flex justify-between items-center z-20 pb-safe pt-2 h-20 shadow-[0_-10px_20px_-15px_rgba(0,0,0,0.1)]">
          {navItems.slice(0, 2).map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link key={item.name} href={item.href} className={`flex flex-col items-center gap-1 ${isActive ? "text-[var(--color-zenith-cyan)]" : "text-[var(--color-zenith-text-light)]"}`}>
                <Icon className="w-6 h-6" />
                <span className="text-[10px] font-medium">{item.name}</span>
              </Link>
            )
          })}
          
          {/* Floating Action Button (Mobile) */}
          <div className="relative -top-5">
            <Link href="/dashboard/convert">
              <button className="w-14 h-14 rounded-full bg-[var(--color-zenith-navy)] flex items-center justify-center shadow-lg shadow-[var(--color-zenith-navy)]/30 border-4 border-[var(--color-zenith-gray-50)] transform transition-transform active:scale-95">
                <Plus className="w-6 h-6 text-white" />
              </button>
            </Link>
          </div>

          {navItems.slice(2, 4).map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link key={item.name} href={item.href} className={`flex flex-col items-center gap-1 ${isActive ? "text-[var(--color-zenith-cyan)]" : "text-[var(--color-zenith-text-light)]"}`}>
                <Icon className="w-6 h-6" />
                <span className="text-[10px] font-medium">{item.name}</span>
              </Link>
            )
          })}
        </div>
      </main>
      {/* Modals */}
      <GiftModal isOpen={isGiftOpen} onClose={() => setIsGiftOpen(false)} />
      <NotificationModal isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
    </div>
  )
}
