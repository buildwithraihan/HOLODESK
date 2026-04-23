import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Workspace from './pages/Workspace'
import Assistant from './pages/Assistant'
import Collaboration from './pages/Collaboration'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'

const pages = {
  dashboard: Dashboard,
  workspace: Workspace,
  assistant: Assistant,
  collaboration: Collaboration,
  analytics: Analytics,
  settings: Settings,
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const Page = pages[activePage] || Dashboard

  return (
    <div className="flex min-h-screen bg-[#020817] animate-flicker">
      {/* Background grid */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,212,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none opacity-5"
        style={{ background: 'radial-gradient(circle, #00d4ff, transparent)', filter: 'blur(60px)' }} />

      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="flex-1 overflow-y-auto p-6 relative z-10">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-xs text-slate-700 font-mono uppercase tracking-widest">
            {activePage.replace(/([A-Z])/g, ' $1')}
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-700 font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              HOLO-CORE ONLINE
            </span>
            <span>|</span>
            <span>{new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>

        <Page setActivePage={setActivePage} />
      </main>
    </div>
  )
}
