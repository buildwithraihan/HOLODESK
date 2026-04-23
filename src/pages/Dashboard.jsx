import { Box, Bot, Users, BarChart3, Zap, Shield, Activity, TrendingUp } from 'lucide-react'
import HoloCard from '../components/HoloCard'

const overviewCards = [
  { icon: Box, label: 'Workspace', value: '3 Active', sub: 'Holographic models loaded', color: '#00d4ff' },
  { icon: Bot, label: 'AI Tools', value: '12 Online', sub: 'Neural cores operational', color: '#7c3aed' },
  { icon: Users, label: 'Collaboration', value: '4 Users', sub: 'Shared session active', color: '#06b6d4' },
  { icon: BarChart3, label: 'Analytics', value: '94.3%', sub: 'System efficiency', color: '#10b981' },
]

const recentActivity = [
  { icon: Zap, text: 'AI Core completed deep scan', time: '2m ago', color: '#00d4ff' },
  { icon: Box, text: 'New 3D model loaded: NeuralNet_v3', time: '8m ago', color: '#7c3aed' },
  { icon: Users, text: 'Dr. Banner joined workspace', time: '15m ago', color: '#10b981' },
  { icon: Shield, text: 'Security protocol updated', time: '1h ago', color: '#f59e0b' },
  { icon: Activity, text: 'Holographic calibration complete', time: '2h ago', color: '#06b6d4' },
]

export default function Dashboard({ setActivePage }) {
  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden p-8"
        style={{
          background: 'linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(0,102,255,0.05) 50%, rgba(124,58,237,0.08) 100%)',
          border: '1px solid rgba(0,212,255,0.15)',
        }}>
        <div className="absolute inset-0 scan-line opacity-30 pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-green-400 font-mono uppercase tracking-widest">System Online</span>
          </div>
          <h1 className="text-3xl font-bold mb-1">
            <span className="holo-text">HoloDesk</span>
            <span className="text-slate-300"> Workspace</span>
          </h1>
          <p className="text-slate-500 text-sm max-w-lg">
            AI-powered holographic interface. Manipulate 3D data, collaborate in real-time, and leverage neural intelligence.
          </p>
          <div className="flex gap-3 mt-5">
            <button onClick={() => setActivePage('workspace')}
              className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ background: 'linear-gradient(135deg, #00d4ff33, #0066ff33)', border: '1px solid #00d4ff55', color: '#00d4ff' }}>
              Open Workspace
            </button>
            <button onClick={() => setActivePage('assistant')}
              className="px-5 py-2.5 rounded-xl text-sm font-medium glass text-slate-300 hover:text-cyan-300 transition-all duration-200">
              Launch AI
            </button>
          </div>
        </div>
        {/* Decorative orb */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full opacity-20 animate-float pointer-events-none"
          style={{ background: 'radial-gradient(circle, #00d4ff, transparent)', filter: 'blur(20px)' }} />
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewCards.map(c => {
          const Icon = c.icon
          return (
            <HoloCard key={c.label} onClick={() => {}}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: `${c.color}18`, border: `1px solid ${c.color}33` }}>
                  <Icon size={18} style={{ color: c.color }} />
                </div>
                <TrendingUp size={14} className="text-green-400 opacity-60" />
              </div>
              <div className="text-xl font-bold" style={{ color: c.color }}>{c.value}</div>
              <div className="text-sm font-medium text-slate-300 mt-0.5">{c.label}</div>
              <div className="text-xs text-slate-600 mt-1">{c.sub}</div>
            </HoloCard>
          )
        })}
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent activity */}
        <HoloCard>
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-4">Recent Activity</div>
          <div className="space-y-3">
            {recentActivity.map((a, i) => {
              const Icon = a.icon
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${a.color}18`, border: `1px solid ${a.color}33` }}>
                    <Icon size={13} style={{ color: a.color }} />
                  </div>
                  <div className="flex-1 text-sm text-slate-400">{a.text}</div>
                  <div className="text-xs text-slate-700 shrink-0">{a.time}</div>
                </div>
              )
            })}
          </div>
        </HoloCard>

        {/* Quick stats */}
        <HoloCard>
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-4">System Status</div>
          <div className="space-y-3">
            {[
              { label: 'Holographic Core', val: 94, color: '#00d4ff' },
              { label: 'AI Neural Network', val: 87, color: '#7c3aed' },
              { label: 'Data Sync', val: 100, color: '#10b981' },
              { label: 'Collaboration Layer', val: 72, color: '#06b6d4' },
              { label: 'Security Protocol', val: 98, color: '#f59e0b' },
            ].map(s => (
              <div key={s.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">{s.label}</span>
                  <span style={{ color: s.color }}>{s.val}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${s.val}%`, background: `linear-gradient(90deg, ${s.color}88, ${s.color})` }} />
                </div>
              </div>
            ))}
          </div>
        </HoloCard>
      </div>
    </div>
  )
}
