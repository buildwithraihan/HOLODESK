import { useState } from 'react'
import { Send, Wifi, WifiOff } from 'lucide-react'

const users = [
  { id: 1, name: 'Dr. Stark', role: 'Lead Engineer', color: '#00d4ff', status: 'active', avatar: 'DS' },
  { id: 2, name: 'Pepper V.', role: 'Systems Analyst', color: '#7c3aed', status: 'active', avatar: 'PV' },
  { id: 3, name: 'Rhodes J.', role: 'Defense AI', color: '#06b6d4', status: 'idle', avatar: 'RJ' },
  { id: 4, name: 'Banner B.', role: 'Data Science', color: '#10b981', status: 'active', avatar: 'BB' },
]

const initialChat = [
  { userId: 1, text: 'Holographic model loaded. Check the neural net node.', time: '14:22' },
  { userId: 4, text: 'Running anomaly detection on the data layer now.', time: '14:23' },
  { userId: 2, text: 'I see 3 structural inconsistencies in sector 7.', time: '14:24' },
]

export default function CollaborationPanel() {
  const [messages, setMessages] = useState(initialChat)
  const [input, setInput] = useState('')

  const send = () => {
    if (!input.trim()) return
    setMessages(m => [...m, { userId: 1, text: input.trim(), time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }) }])
    setInput('')
  }

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Users */}
      <div>
        <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Active Users ({users.filter(u => u.status === 'active').length})</div>
        <div className="flex flex-wrap gap-2">
          {users.map(u => (
            <div key={u.id} className="flex items-center gap-2 glass rounded-lg px-3 py-2 group hover:border-cyan-500/30 transition-all">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                style={{ background: `${u.color}22`, border: `1px solid ${u.color}55`, color: u.color }}>
                {u.avatar}
              </div>
              <div>
                <div className="text-xs font-medium text-slate-300">{u.name}</div>
                <div className="text-xs text-slate-600">{u.role}</div>
              </div>
              <div className={`ml-1 w-1.5 h-1.5 rounded-full ${u.status === 'active' ? 'bg-green-400 animate-pulse' : 'bg-slate-600'}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Shared workspace indicator */}
      <div className="glass rounded-xl p-3 flex items-center gap-3">
        <Wifi size={16} className="text-cyan-400 animate-pulse" />
        <div className="flex-1">
          <div className="text-xs text-cyan-400 font-medium">Shared Workspace Active</div>
          <div className="text-xs text-slate-600">Syncing holographic state across 4 nodes</div>
        </div>
        <div className="text-xs text-green-400 font-mono">LIVE</div>
      </div>

      {/* Chat */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Discussion</div>
        <div className="flex-1 overflow-y-auto space-y-2 mb-3">
          {messages.map((m, i) => {
            const user = users.find(u => u.id === m.userId)
            return (
              <div key={i} className="flex gap-2 items-start">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                  style={{ background: `${user.color}22`, border: `1px solid ${user.color}44`, color: user.color }}>
                  {user.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-medium" style={{ color: user.color }}>{user.name}</span>
                    <span className="text-xs text-slate-700">{m.time}</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{m.text}</div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="flex gap-2">
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Send message..."
            className="flex-1 glass rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-600 outline-none focus:border-cyan-500/40 transition-colors" />
          <button onClick={send}
            className="w-8 h-8 rounded-xl flex items-center justify-center glass hover:border-cyan-500/40 transition-all">
            <Send size={13} className="text-cyan-400" />
          </button>
        </div>
      </div>
    </div>
  )
}
