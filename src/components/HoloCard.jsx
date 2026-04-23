export default function HoloCard({ children, className = '', glowColor = '#00d4ff', onClick }) {
  return (
    <div
      onClick={onClick}
      className={`glass rounded-xl p-5 transition-all duration-300 hover:scale-[1.02] cursor-default
        hover:border-cyan-400/40 group relative overflow-hidden ${className} ${onClick ? 'cursor-pointer' : ''}`}
      style={{ '--glow': glowColor }}
    >
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
          style={{ animation: 'scan 2s linear infinite', top: 0 }} />
      </div>
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-cyan-500/40 rounded-tl-xl" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-cyan-500/40 rounded-tr-xl" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-cyan-500/40 rounded-bl-xl" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-cyan-500/40 rounded-br-xl" />
      {children}
    </div>
  )
}
