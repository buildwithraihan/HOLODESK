import { useState } from 'react'
import {
  LayoutDashboard, Box, Bot, Users, BarChart3,
  Settings, Zap, ChevronLeft, ChevronRight, Activity
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: Box, label: 'Workspace', id: 'workspace' },
  { icon: Bot, label: 'AI Assistant', id: 'assistant' },
  { icon: Users, label: 'Collaboration', id: 'collaboration' },
  { icon: BarChart3, label: 'Analytics', id: 'analytics' },
  { icon: Settings, label: 'Settings', id: 'settings' },
]

export default function Sidebar({ activePage, setActivePage }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`relative flex flex-col glass-dark transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'} min-h-screen shrink-0`}
      style={{ borderRight: '1px solid rgba(0,212,255,0.12)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-cyan-500/10">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 animate-pulse-glow"
          style={{ background: 'linear-gradient(135deg, #00d4ff22, #0066ff22)', border: '1px solid #00d4ff55' }}>
          <Activity size={16} className="text-cyan-400" />
        </div>
        {!collapsed && (
          <span className="font-bold text-sm tracking-widest holo-text uppercase">HoloDesk</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 space-y-1 px-2">
        {navItems.map(({ icon: Icon, label, id }) => (
          <button
            key={id}
            onClick={() => setActivePage(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group
              ${activePage === id
                ? 'glass holo-glow text-cyan-300'
                : 'text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/5'
              }`}
          >
            <Icon size={18} className={`shrink-0 ${activePage === id ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400'}`} />
            {!collapsed && <span className="truncate">{label}</span>}
            {!collapsed && activePage === id && (
              <span className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            )}
          </button>
        ))}
      </nav>

      {/* Status */}
      {!collapsed && (
        <div className="mx-3 mb-4 p-3 rounded-lg glass">
          <div className="flex items-center gap-2 mb-1">
            <Zap size={12} className="text-cyan-400" />
            <span className="text-xs text-cyan-400 font-medium">System Online</span>
          </div>
          <div className="text-xs text-slate-500">AI Core: Active</div>
          <div className="mt-2 h-1 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 animate-pulse" />
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-8 w-6 h-6 rounded-full glass-dark border border-cyan-500/20 flex items-center justify-center text-cyan-400 hover:text-cyan-300 transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  )
}
