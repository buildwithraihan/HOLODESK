import HoloCard from '../components/HoloCard'
import AIAssistant from '../components/AIAssistant'
import { Brain, Cpu, Database, Zap } from 'lucide-react'

const capabilities = [
  { icon: Brain, label: 'Model Analysis', desc: 'Deep scan 3D structures' },
  { icon: Cpu, label: 'AI Processing', desc: 'Neural inference engine' },
  { icon: Database, label: 'Data Insights', desc: 'Pattern recognition' },
  { icon: Zap, label: 'Smart Actions', desc: 'Automated workflows' },
]

export default function Assistant() {
  return (
    <div className="flex gap-4 h-[calc(100vh-120px)]">
      {/* Chat panel */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-200">AI Assistant</h2>
          <p className="text-xs text-slate-600">Powered by HoloDesk Neural Core v4.2</p>
        </div>
        <HoloCard className="flex-1 flex flex-col" style={{ minHeight: 0 }}>
          <AIAssistant />
        </HoloCard>
      </div>

      {/* Sidebar info */}
      <div className="w-64 shrink-0 space-y-4">
        {/* AI status */}
        <HoloCard>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center animate-pulse-glow"
              style={{ background: 'radial-gradient(circle, #00d4ff22, #0066ff11)', border: '2px solid #00d4ff44' }}>
              <Brain size={28} className="text-cyan-400" />
            </div>
            <div className="text-sm font-bold holo-text">JARVIS-HD</div>
            <div className="text-xs text-slate-600 mt-1">HoloDesk AI Core</div>
            <div className="flex items-center justify-center gap-1.5 mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-green-400">Online</span>
            </div>
          </div>
        </HoloCard>

        {/* Capabilities */}
        <HoloCard>
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">Capabilities</div>
          <div className="space-y-2">
            {capabilities.map(c => {
              const Icon = c.icon
              return (
                <div key={c.label} className="flex items-center gap-3 p-2 rounded-lg hover:bg-cyan-500/5 transition-colors">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: '#00d4ff18', border: '1px solid #00d4ff33' }}>
                    <Icon size={13} className="text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-300">{c.label}</div>
                    <div className="text-xs text-slate-600">{c.desc}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </HoloCard>

        {/* Stats */}
        <HoloCard>
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">Session Stats</div>
          <div className="space-y-2">
            {[
              { label: 'Queries', value: '24' },
              { label: 'Avg Response', value: '1.2s' },
              { label: 'Accuracy', value: '97.4%' },
              { label: 'Models Scanned', value: '3' },
            ].map(s => (
              <div key={s.label} className="flex justify-between text-xs">
                <span className="text-slate-500">{s.label}</span>
                <span className="text-cyan-400 font-mono">{s.value}</span>
              </div>
            ))}
          </div>
        </HoloCard>
      </div>
    </div>
  )
}
