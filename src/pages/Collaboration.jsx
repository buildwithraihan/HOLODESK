import HoloCard from '../components/HoloCard'
import CollaborationPanel from '../components/CollaborationPanel'
import Workspace3D from '../components/Workspace3D'

export default function Collaboration() {
  return (
    <div className="flex gap-4 h-[calc(100vh-120px)]">
      {/* Shared workspace */}
      <div className="flex-1 flex flex-col gap-4 min-w-0">
        <div>
          <h2 className="text-lg font-bold text-slate-200">Collaboration Room</h2>
          <p className="text-xs text-slate-600">Shared holographic workspace · 4 users connected</p>
        </div>
        <HoloCard className="flex-1 !p-0 overflow-hidden">
          <div className="w-full h-full" style={{ minHeight: '400px' }}>
            <Workspace3D />
          </div>
        </HoloCard>
        {/* User cursors indicator */}
        <div className="glass rounded-xl px-4 py-2.5 flex items-center gap-4">
          <span className="text-xs text-slate-500">Active cursors:</span>
          {[
            { name: 'DS', color: '#00d4ff' },
            { name: 'PV', color: '#7c3aed' },
            { name: 'BB', color: '#10b981' },
          ].map(u => (
            <div key={u.name} className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: `${u.color}22`, border: `1px solid ${u.color}55`, color: u.color }}>
                {u.name}
              </div>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: u.color }} />
            </div>
          ))}
        </div>
      </div>

      {/* Collaboration panel */}
      <div className="w-72 shrink-0">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-300">Team Panel</h3>
        </div>
        <HoloCard className="h-[calc(100%-40px)] flex flex-col">
          <CollaborationPanel />
        </HoloCard>
      </div>
    </div>
  )
}
