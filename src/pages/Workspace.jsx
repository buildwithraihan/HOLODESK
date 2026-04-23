import HoloCard from '../components/HoloCard'
import Workspace3D from '../components/Workspace3D'
import GestureControls from '../components/GestureControls'
import { useState } from 'react'
import { Layers, Eye, Download, Share2 } from 'lucide-react'

const models = [
  { id: 1, name: 'NeuralNet_v3', type: 'AI Architecture', nodes: 5, active: true },
  { id: 2, name: 'DataCore_Alpha', type: 'Data Structure', nodes: 8, active: false },
  { id: 3, name: 'HoloMatrix_X', type: 'Holographic Grid', nodes: 12, active: false },
]

export default function Workspace() {
  const [activeModel, setActiveModel] = useState(1)
  const [gestureLog, setGestureLog] = useState([])

  const handleGesture = (key) => {
    setGestureLog(g => [`${key.toUpperCase()} command sent`, ...g].slice(0, 4))
  }

  return (
    <div className="flex gap-4 h-[calc(100vh-120px)]">
      {/* Main 3D viewport */}
      <div className="flex-1 flex flex-col gap-4 min-w-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-200">Holographic Workspace</h2>
            <p className="text-xs text-slate-600">Drag to rotate · Scroll to zoom · Click nodes to inspect</p>
          </div>
          <div className="flex gap-2">
            {[Eye, Download, Share2].map((Icon, i) => (
              <button key={i} className="w-8 h-8 glass rounded-lg flex items-center justify-center text-slate-500 hover:text-cyan-400 transition-colors">
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>

        <HoloCard className="flex-1 !p-0 overflow-hidden" style={{ minHeight: 0 }}>
          <div className="w-full h-full" style={{ minHeight: '400px' }}>
            <Workspace3D />
          </div>
        </HoloCard>

        {/* Gesture log */}
        {gestureLog.length > 0 && (
          <div className="glass rounded-xl px-4 py-2 flex gap-4 overflow-x-auto">
            {gestureLog.map((g, i) => (
              <span key={i} className="text-xs text-cyan-400/60 font-mono whitespace-nowrap">⚡ {g}</span>
            ))}
          </div>
        )}
      </div>

      {/* Right panel */}
      <div className="w-64 flex flex-col gap-4 shrink-0">
        {/* Model selector */}
        <HoloCard>
          <div className="flex items-center gap-2 mb-3">
            <Layers size={14} className="text-cyan-400" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">Models</span>
          </div>
          <div className="space-y-2">
            {models.map(m => (
              <button key={m.id} onClick={() => setActiveModel(m.id)}
                className={`w-full text-left p-2.5 rounded-lg text-xs transition-all duration-200
                  ${activeModel === m.id ? 'glass border-cyan-500/40 text-cyan-300' : 'hover:bg-cyan-500/5 text-slate-400 hover:text-slate-300'}`}>
                <div className="flex items-center justify-between">
                  <span className="font-medium">{m.name}</span>
                  {activeModel === m.id && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />}
                </div>
                <div className="text-slate-600 mt-0.5">{m.type} · {m.nodes} nodes</div>
              </button>
            ))}
          </div>
        </HoloCard>

        {/* Gesture controls */}
        <HoloCard>
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">Gesture Controls</div>
          <GestureControls onGesture={handleGesture} />
        </HoloCard>
      </div>
    </div>
  )
}
