import { useState } from 'react'
import { RotateCcw, ZoomIn, ZoomOut, Maximize2, Hand, Cpu } from 'lucide-react'

const gestures = [
  { icon: RotateCcw, label: 'Rotate Object', key: 'rotate', desc: 'Spin hologram 360°' },
  { icon: ZoomIn, label: 'Zoom In', key: 'zoomin', desc: 'Magnify focal point' },
  { icon: ZoomOut, label: 'Zoom Out', key: 'zoomout', desc: 'Expand field of view' },
  { icon: Maximize2, label: 'Expand', key: 'expand', desc: 'Full projection mode' },
  { icon: Hand, label: 'Interact', key: 'interact', desc: 'Enable touch layer' },
  { icon: Cpu, label: 'AI Analyze', key: 'analyze', desc: 'Run AI scan' },
]

export default function GestureControls({ onGesture }) {
  const [active, setActive] = useState(null)
  const [feedback, setFeedback] = useState('')

  const trigger = (g) => {
    setActive(g.key)
    setFeedback(`${g.label} activated`)
    onGesture && onGesture(g.key)
    setTimeout(() => { setActive(null); setFeedback('') }, 1500)
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {gestures.map(g => {
          const Icon = g.icon
          const isActive = active === g.key
          return (
            <button
              key={g.key}
              onClick={() => trigger(g)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl text-xs transition-all duration-200
                ${isActive
                  ? 'bg-cyan-500/20 border border-cyan-400/60 text-cyan-300 scale-95 holo-glow'
                  : 'glass border-transparent hover:border-cyan-500/30 hover:bg-cyan-500/10 text-slate-400 hover:text-cyan-300'
                }`}
            >
              <Icon size={18} className={isActive ? 'text-cyan-400' : ''} />
              <span className="text-center leading-tight">{g.label}</span>
            </button>
          )
        })}
      </div>
      {feedback && (
        <div className="text-xs text-center text-cyan-400 py-1.5 glass rounded-lg animate-pulse">
          ⚡ {feedback}
        </div>
      )}
    </div>
  )
}
