import { useState } from 'react'
import HoloCard from '../components/HoloCard'

function Toggle({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)}
      className={`w-10 h-5 rounded-full transition-all duration-300 relative ${value ? 'bg-cyan-500/40 border-cyan-500/60' : 'bg-slate-800 border-slate-700'} border`}>
      <div className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300 ${value ? 'left-5 bg-cyan-400' : 'left-0.5 bg-slate-600'}`} />
    </button>
  )
}

export default function Settings() {
  const [settings, setSettings] = useState({
    holoGlow: true, scanLines: true, aiAssist: true, autoRotate: false,
    collaboration: true, notifications: true, darkMode: true, highRes: false,
  })

  const set = (key) => (val) => setSettings(s => ({ ...s, [key]: val }))

  const sections = [
    {
      title: 'Display',
      items: [
        { key: 'holoGlow', label: 'Holographic Glow Effects', desc: 'Cyan neon glow on UI elements' },
        { key: 'scanLines', label: 'Scan Line Overlay', desc: 'Retro holographic scan effect' },
        { key: 'autoRotate', label: 'Auto-Rotate Models', desc: 'Continuous 3D model rotation' },
        { key: 'highRes', label: 'High Resolution Mode', desc: 'Enhanced holographic fidelity' },
      ]
    },
    {
      title: 'AI & System',
      items: [
        { key: 'aiAssist', label: 'AI Assistant', desc: 'Enable JARVIS-HD neural core' },
        { key: 'collaboration', label: 'Collaboration Mode', desc: 'Multi-user workspace sharing' },
        { key: 'notifications', label: 'System Notifications', desc: 'AI alerts and status updates' },
        { key: 'darkMode', label: 'Dark Mode', desc: 'Holographic dark interface' },
      ]
    }
  ]

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-200">Settings</h2>
        <p className="text-xs text-slate-600">Configure your HoloDesk experience</p>
      </div>

      {sections.map(section => (
        <HoloCard key={section.title}>
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-4">{section.title}</div>
          <div className="space-y-4">
            {section.items.map(item => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-300">{item.label}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{item.desc}</div>
                </div>
                <Toggle value={settings[item.key]} onChange={set(item.key)} />
              </div>
            ))}
          </div>
        </HoloCard>
      ))}

      {/* Profile */}
      <HoloCard>
        <div className="text-xs text-slate-500 uppercase tracking-wider mb-4">Profile</div>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
            style={{ background: '#00d4ff22', border: '2px solid #00d4ff44', color: '#00d4ff' }}>
            DS
          </div>
          <div>
            <div className="text-sm font-medium text-slate-200">Dr. Stark</div>
            <div className="text-xs text-slate-600">Lead Engineer · HoloDesk v4.2</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button className="py-2 rounded-xl text-xs glass text-slate-400 hover:text-cyan-300 transition-colors">Edit Profile</button>
          <button className="py-2 rounded-xl text-xs glass text-slate-400 hover:text-cyan-300 transition-colors">Export Data</button>
        </div>
      </HoloCard>

      <div className="text-center text-xs text-slate-700">HoloDesk v4.2.0 · AI Core Build 2024.12</div>
    </div>
  )
}
