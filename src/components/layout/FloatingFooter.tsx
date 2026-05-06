import { Terminal, Brain, Palette } from "lucide-react"

export function FloatingFooter() {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-[var(--color-zenith-cyan)] text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-6 font-medium text-sm backdrop-blur-md bg-opacity-95">
        
        <div className="flex items-center gap-2 group cursor-pointer">
          <Palette className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>App do zero com UI</span>
        </div>
        
        <div className="w-px h-4 bg-white/30"></div>
        
        <div className="flex items-center gap-2 group cursor-pointer">
          <Brain className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>IA</span>
        </div>
        
        <div className="w-px h-4 bg-white/30"></div>
        
        <div className="flex items-center gap-2 group cursor-pointer">
          <Terminal className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>Vibe Coding</span>
        </div>
        
      </div>
    </div>
  )
}
