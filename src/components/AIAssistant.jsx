import { useState, useRef, useEffect } from 'react'
import { Send, Bot, Sparkles, Zap } from 'lucide-react'

const suggestions = [
  'Analyze the current 3D model',
  'Show structural weak points',
  'Generate performance report',
  'Optimize hologram resolution',
]

const initialMessages = [
  { role: 'ai', text: 'HoloDesk AI online. I can analyze your 3D workspace, provide insights, and assist with holographic interactions. How can I help?' },
]

const aiResponses = [
  'Scanning holographic matrix... Analysis complete. The structure shows optimal load distribution across 5 primary nodes.',
  'Neural network processing your query. I detect 3 anomalies in the data layer that require attention.',
  'Holographic resolution is at 94.7%. I recommend recalibrating the projection axis for better clarity.',
  'Running deep scan... The AI core is operating at peak efficiency. All subsystems nominal.',
  'Interesting query. Based on current workspace data, I suggest expanding the neural net node for better throughput.',
]

let aiIdx = 0

export default function AIAssistant() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const send = (text) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    setMessages(m => [...m, { role: 'user', text: msg }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(m => [...m, { role: 'ai', text: aiResponses[aiIdx % aiResponses.length] }])
      aiIdx++
    }, 1200)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 mb-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {m.role === 'ai' && (
              <div className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #00d4ff22, #0066ff22)', border: '1px solid #00d4ff44' }}>
                <Bot size={14} className="text-cyan-400" />
              </div>
            )}
            <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm leading-relaxed
              ${m.role === 'ai'
                ? 'glass text-slate-300 rounded-tl-none'
                : 'bg-cyan-500/20 border border-cyan-500/30 text-cyan-100 rounded-tr-none'
              }`}>
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-2">
            <div className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #00d4ff22, #0066ff22)', border: '1px solid #00d4ff44' }}>
              <Bot size={14} className="text-cyan-400" />
            </div>
            <div className="glass px-4 py-3 rounded-xl rounded-tl-none">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {suggestions.map(s => (
          <button key={s} onClick={() => send(s)}
            className="text-xs px-2.5 py-1 rounded-full glass text-cyan-400/80 hover:text-cyan-300 hover:border-cyan-400/40 transition-all duration-200 flex items-center gap-1">
            <Sparkles size={10} />
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Ask the AI..."
          className="flex-1 glass rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-cyan-500/50 transition-colors"
        />
        <button onClick={() => send()}
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ background: 'linear-gradient(135deg, #00d4ff33, #0066ff33)', border: '1px solid #00d4ff44' }}>
          <Send size={16} className="text-cyan-400" />
        </button>
      </div>
    </div>
  )
}
