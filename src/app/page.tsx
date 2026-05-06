import { Button } from "@/components/ui/button"
import { Sparkles, ArrowRight, ShieldCheck, Globe, Zap, Percent, Lock, Smartphone } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-zenith-cream)] relative overflow-x-hidden flex flex-col font-sans scroll-smooth">
      
      {/* Background Decorativo Global */}
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-[var(--color-zenith-pastel-cyan)] rounded-full blur-[100px] opacity-40 pointer-events-none"></div>
      <div className="absolute top-[20%] left-[-5%] w-[40%] h-[40%] bg-[var(--color-zenith-pastel-blue)] rounded-full blur-[100px] opacity-30 pointer-events-none"></div>

      {/* Navegação */}
      <nav className="w-full px-8 py-6 flex items-center justify-between z-50 max-w-7xl mx-auto sticky top-0 bg-[var(--color-zenith-cream)]/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[var(--color-zenith-navy)] rounded-xl flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-xl">Z</span>
          </div>
          <span className="text-[var(--color-zenith-navy)] font-bold text-2xl tracking-tight">Zenith</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#como-funciona" className="text-[var(--color-zenith-text-dark)] font-medium hover:text-[var(--color-zenith-cyan)] transition-colors">Como funciona</a>
          <a href="#taxas" className="text-[var(--color-zenith-text-dark)] font-medium hover:text-[var(--color-zenith-cyan)] transition-colors">Taxas</a>
          <a href="#seguranca" className="text-[var(--color-zenith-text-dark)] font-medium hover:text-[var(--color-zenith-cyan)] transition-colors">Segurança</a>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="hidden md:inline-flex">Entrar</Button>
          </Link>
          <Link href="/register">
            <Button className="rounded-full px-6 shadow-md shadow-[var(--color-zenith-cyan)]/20">Criar conta</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section Centralizada */}
      <section className="w-full max-w-4xl mx-auto px-8 flex flex-col items-center justify-center text-center pt-20 pb-32 z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100 mb-8">
          <Sparkles className="w-5 h-5 text-[var(--color-zenith-cyan)]" />
          <span className="text-sm font-semibold text-[var(--color-zenith-text-dark)]">O futuro do seu dinheiro chegou</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold text-[var(--color-zenith-text-dark)] mb-6 tracking-tight leading-[1.1]">
          Conta Global,<br />
          <span className="text-[var(--color-zenith-navy)]">vida local.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-[var(--color-zenith-text-light)] mb-10 leading-relaxed max-w-2xl">
          Abra sua conta internacional em minutos. Converta, envie e receba em mais de 40 moedas com as melhores taxas do mercado.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/register">
            <Button size="lg" className="text-lg px-10 py-7 rounded-full shadow-xl shadow-[var(--color-zenith-cyan)]/30 flex items-center gap-2">
              Acessar Aplicativo
              <ArrowRight className="w-6 h-6" />
            </Button>
          </Link>
        </div>

        <div className="mt-16 flex items-center gap-6 bg-white/50 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/60 shadow-sm">
          <div className="flex -space-x-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-[var(--color-zenith-gray-200)] overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i}`} alt="user" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="flex flex-col items-start">
            <span className="font-bold text-[var(--color-zenith-text-dark)] text-lg">+100 mil</span>
            <span className="text-sm text-[var(--color-zenith-text-light)]">clientes no mundo todo</span>
          </div>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section id="como-funciona" className="w-full bg-white py-32 px-8 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-zenith-text-dark)] mb-4">Como funciona a Zenith?</h2>
            <p className="text-xl text-[var(--color-zenith-text-light)] max-w-2xl mx-auto">Tudo que você precisa para ser global, em apenas 3 passos simples.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[var(--color-zenith-gray-50)] rounded-3xl p-8 text-center flex flex-col items-center shadow-sm">
              <div className="w-16 h-16 rounded-full bg-[var(--color-zenith-pastel-cyan)] flex items-center justify-center mb-6">
                <Smartphone className="w-8 h-8 text-[var(--color-zenith-cyan)]" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-zenith-text-dark)] mb-3">1. Abra sua conta</h3>
              <p className="text-[var(--color-zenith-text-light)]">Baixe o app ou acesse pelo navegador, preencha seus dados em 2 minutos e pronto.</p>
            </div>
            <div className="bg-[var(--color-zenith-gray-50)] rounded-3xl p-8 text-center flex flex-col items-center shadow-sm">
              <div className="w-16 h-16 rounded-full bg-[var(--color-zenith-pastel-blue)] flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-[var(--color-zenith-navy)]" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-zenith-text-dark)] mb-3">2. Adicione saldo</h3>
              <p className="text-[var(--color-zenith-text-light)]">Faça um PIX ou transferência local e veja seu dinheiro entrar instantaneamente.</p>
            </div>
            <div className="bg-[var(--color-zenith-gray-50)] rounded-3xl p-8 text-center flex flex-col items-center shadow-sm">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-zenith-text-dark)] mb-3">3. Converta e use</h3>
              <p className="text-[var(--color-zenith-text-light)]">Transforme seu dinheiro em Dólar, Euro ou outras moedas e comece a gastar com seu cartão.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Taxas Section */}
      <section id="taxas" className="w-full bg-[var(--color-zenith-navy)] py-32 px-8 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Chega de taxas ocultas e absurdas.</h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              Enquanto os bancos tradicionais cobram até 6% de spread + IOF caro, na Zenith você tem clareza e as melhores taxas do mercado.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-[var(--color-zenith-cyan)]" />
                <span className="text-lg">Zero taxa de manutenção</span>
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-[var(--color-zenith-cyan)]" />
                <span className="text-lg">Spread cambial a partir de 0,9%</span>
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-[var(--color-zenith-cyan)]" />
                <span className="text-lg">Cotação comercial ao vivo</span>
              </li>
            </ul>
            <Link href="/register">
              <Button size="lg" className="bg-[var(--color-zenith-cyan)] hover:bg-[var(--color-zenith-cyan-dark)] text-white text-lg px-8 py-6 rounded-xl shadow-lg shadow-[var(--color-zenith-cyan)]/30">
                Criar conta grátis
              </Button>
            </Link>
          </div>
          
          <div className="md:w-1/2 w-full">
            <div className="bg-white rounded-3xl p-8 text-[var(--color-zenith-text-dark)] shadow-2xl relative">
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-[var(--color-zenith-cyan)] rounded-full flex items-center justify-center shadow-lg">
                <Percent className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Comparação Justa</h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <span className="text-gray-500 font-medium">Bancos Tradicionais</span>
                  <span className="text-red-500 font-bold">Até 6,0% spread</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <span className="text-gray-500 font-medium">Cartão de Crédito</span>
                  <span className="text-red-500 font-bold">5,38% IOF</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-[var(--color-zenith-gray-50)] rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[var(--color-zenith-navy)] rounded-md flex items-center justify-center">
                      <span className="text-white text-xs font-bold">Z</span>
                    </div>
                    <span className="font-bold text-[var(--color-zenith-navy)]">Zenith</span>
                  </div>
                  <span className="text-[var(--color-zenith-navy)] font-bold text-xl">1,1% IOF</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Segurança Section */}
      <section id="seguranca" className="w-full bg-white py-32 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-zenith-text-dark)] mb-6">Sua segurança é inegociável.</h2>
            <p className="text-xl text-[var(--color-zenith-text-light)] mb-8 leading-relaxed">
              Trabalhamos com criptografia de ponta e somos regulamentados internacionalmente para garantir que o seu dinheiro esteja sempre protegido.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[var(--color-zenith-gray-50)] p-6 rounded-2xl">
                <Lock className="w-8 h-8 text-[var(--color-zenith-navy)] mb-3" />
                <h4 className="font-bold text-[var(--color-zenith-text-dark)] mb-2">Criptografia AES-256</h4>
                <p className="text-sm text-[var(--color-zenith-text-light)]">O mesmo nível de segurança utilizado por governos e forças armadas.</p>
              </div>
              <div className="bg-[var(--color-zenith-gray-50)] p-6 rounded-2xl">
                <ShieldCheck className="w-8 h-8 text-[var(--color-zenith-cyan)] mb-3" />
                <h4 className="font-bold text-[var(--color-zenith-text-dark)] mb-2">Regulamentação</h4>
                <p className="text-sm text-[var(--color-zenith-text-light)]">Instituição financeira autorizada e regulamentada internacionalmente.</p>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2 flex justify-center">
            {/* Visualização de Segurança */}
            <div className="relative w-full max-w-md aspect-square rounded-full bg-[var(--color-zenith-gray-50)] flex items-center justify-center p-10 border border-gray-100 shadow-inner">
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-[var(--color-zenith-navy)]/20 animate-[spin_20s_linear_infinite]"></div>
              <div className="w-full h-full bg-white rounded-full shadow-2xl flex flex-col items-center justify-center border-8 border-[var(--color-zenith-gray-50)] z-10 relative">
                <Lock className="w-20 h-20 text-[var(--color-zenith-navy)] mb-4" />
                <span className="text-2xl font-bold text-[var(--color-zenith-text-dark)]">100%</span>
                <span className="text-[var(--color-zenith-text-light)] font-medium">Seguro</span>
              </div>
              
              {/* Badges Flutuantes */}
              <div className="absolute top-10 -right-4 bg-white p-3 rounded-xl shadow-lg border border-gray-50 flex items-center gap-2 z-20">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-xs font-bold text-[var(--color-zenith-text-dark)]">Online</span>
              </div>
              <div className="absolute bottom-20 -left-6 bg-white p-3 rounded-xl shadow-lg border border-gray-50 flex items-center gap-2 z-20">
                <ShieldCheck className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-bold text-[var(--color-zenith-text-dark)]">Protegido</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Simples */}
      <footer className="w-full bg-[var(--color-zenith-gray-50)] py-12 px-8 text-center border-t border-gray-200">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-8 h-8 bg-[var(--color-zenith-navy)] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">Z</span>
          </div>
          <span className="text-[var(--color-zenith-text-dark)] font-bold text-xl">Zenith</span>
        </div>
        <p className="text-[var(--color-zenith-text-light)] text-sm mb-4">
          © {new Date().getFullYear()} Zenith S.A. Todos os direitos reservados.
        </p>
        <p className="text-[var(--color-zenith-text-light)] text-xs max-w-2xl mx-auto">
          A Zenith atua como correspondente cambial. As taxas e valores podem variar dependendo do mercado.
        </p>
      </footer>
    </main>
  )
}
