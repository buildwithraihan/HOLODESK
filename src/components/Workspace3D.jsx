import { useState, useRef, useEffect } from 'react'

export default function Workspace3D() {
  const [rotation, setRotation] = useState({ x: 20, y: 30 })
  const [scale, setScale] = useState(1)
  const [isDragging, setIsDragging] = useState(false)
  const [lastMouse, setLastMouse] = useState({ x: 0, y: 0 })
  const [activeNode, setActiveNode] = useState(null)
  const containerRef = useRef(null)

  const handleMouseDown = (e) => {
    setIsDragging(true)
    setLastMouse({ x: e.clientX, y: e.clientY })
  }
  const handleMouseMove = (e) => {
    if (!isDragging) return
    const dx = e.clientX - lastMouse.x
    const dy = e.clientY - lastMouse.y
    setRotation(r => ({ x: r.x - dy * 0.4, y: r.y + dx * 0.4 }))
    setLastMouse({ x: e.clientX, y: e.clientY })
  }
  const handleMouseUp = () => setIsDragging(false)
  const handleWheel = (e) => {
    e.preventDefault()
    setScale(s => Math.min(2, Math.max(0.4, s - e.deltaY * 0.001)))
  }

  useEffect(() => {
    const el = containerRef.current
    if (el) el.addEventListener('wheel', handleWheel, { passive: false })
    return () => { if (el) el.removeEventListener('wheel', handleWheel) }
  }, [])

  const nodes = [
    { id: 1, label: 'Core AI', x: 0, y: 0, z: 0, color: '#00d4ff' },
    { id: 2, label: 'Data Layer', x: 80, y: -40, z: 30, color: '#7c3aed' },
    { id: 3, label: 'Neural Net', x: -80, y: 20, z: -20, color: '#06b6d4' },
    { id: 4, label: 'Interface', x: 40, y: 60, z: 40, color: '#0ea5e9' },
    { id: 5, label: 'Analytics', x: -50, y: -60, z: 20, color: '#8b5cf6' },
  ]

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center overflow-hidden select-none"
      style={{ cursor: isDragging ? 'grabbing' : 'grab', perspective: '800px' }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Grid floor */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          animation: 'grid-move 4s linear infinite',
        }}
      />

      {/* Holographic rings */}
      <div className="absolute" style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})` }}>
        {[120, 180, 240].map((r, i) => (
          <div key={i} className="absolute rounded-full border border-cyan-500/20"
            style={{
              width: r * 2, height: r * 2,
              top: -r, left: -r,
              animation: `rotate-slow ${6 + i * 2}s linear infinite`,
              borderStyle: i === 1 ? 'dashed' : 'solid',
            }}
          />
        ))}

        {/* Central orb */}
        <div className="absolute w-16 h-16 rounded-full animate-pulse-glow"
          style={{
            top: -32, left: -32,
            background: 'radial-gradient(circle, #00d4ff44 0%, #0066ff22 50%, transparent 70%)',
            border: '2px solid #00d4ff88',
            boxShadow: '0 0 40px #00d4ff66, inset 0 0 20px #00d4ff22',
          }}
        >
          <div className="absolute inset-2 rounded-full"
            style={{ background: 'radial-gradient(circle, #00d4ffaa, #0066ff44)' }} />
        </div>

        {/* Nodes */}
        {nodes.map(node => (
          <div key={node.id}
            className="absolute flex flex-col items-center cursor-pointer group"
            style={{ top: node.y - 8, left: node.x - 8 }}
            onClick={(e) => { e.stopPropagation(); setActiveNode(activeNode === node.id ? null : node.id) }}
          >
            {/* Connection line to center */}
            <svg className="absolute pointer-events-none" style={{ top: 8, left: 8, overflow: 'visible' }}>
              <line x1={0} y1={0} x2={-node.x} y2={-node.y}
                stroke={node.color} strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            </svg>
            <div className="w-4 h-4 rounded-full transition-all duration-200 group-hover:scale-150"
              style={{
                background: node.color,
                boxShadow: `0 0 12px ${node.color}88`,
                border: `1px solid ${node.color}`,
              }}
            />
            {(activeNode === node.id) && (
              <div className="absolute -top-8 whitespace-nowrap glass rounded px-2 py-1 text-xs"
                style={{ color: node.color, border: `1px solid ${node.color}44` }}>
                {node.label}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Scan overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
          style={{ animation: 'scan 3s linear infinite' }} />
      </div>

      {/* Corner HUD */}
      <div className="absolute top-3 left-3 text-xs text-cyan-500/60 font-mono space-y-0.5 pointer-events-none">
        <div>ROT X: {rotation.x.toFixed(1)}°</div>
        <div>ROT Y: {rotation.y.toFixed(1)}°</div>
        <div>SCALE: {scale.toFixed(2)}x</div>
      </div>
      <div className="absolute top-3 right-3 text-xs text-cyan-500/60 font-mono text-right pointer-events-none">
        <div className="flex items-center gap-1 justify-end">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          HOLO ACTIVE
        </div>
        <div>NODES: {nodes.length}</div>
      </div>
      <div className="absolute bottom-3 left-3 text-xs text-slate-600 pointer-events-none">
        Drag to rotate · Scroll to zoom · Click nodes
      </div>
    </div>
  )
}
