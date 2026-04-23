import { AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

const areaData = [
  { t: '00:00', val: 40 }, { t: '04:00', val: 65 }, { t: '08:00', val: 55 },
  { t: '12:00', val: 90 }, { t: '16:00', val: 75 }, { t: '20:00', val: 85 }, { t: '24:00', val: 70 },
]
const barData = [
  { name: 'Core AI', v: 94 }, { name: 'Neural', v: 78 }, { name: 'Data', v: 88 },
  { name: 'Interface', v: 65 }, { name: 'Analytics', v: 91 },
]
const radarData = [
  { subject: 'Speed', A: 90 }, { subject: 'Accuracy', A: 85 }, { subject: 'Stability', A: 78 },
  { subject: 'Efficiency', A: 92 }, { subject: 'Coverage', A: 70 },
]

const tooltipStyle = {
  backgroundColor: '#0a0f1e',
  border: '1px solid rgba(0,212,255,0.2)',
  borderRadius: '8px',
  color: '#00d4ff',
  fontSize: '11px',
}

export default function AnalyticsPanel() {
  return (
    <div className="space-y-4">
      {/* Metrics row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Holo Uptime', value: '99.7%', delta: '+0.2%' },
          { label: 'AI Accuracy', value: '94.3%', delta: '+1.8%' },
          { label: 'Nodes Active', value: '5/5', delta: 'All OK' },
        ].map(m => (
          <div key={m.label} className="glass rounded-xl p-3 text-center">
            <div className="text-lg font-bold holo-text">{m.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
            <div className="text-xs text-green-400 mt-1">{m.delta}</div>
          </div>
        ))}
      </div>

      {/* Area chart */}
      <div className="glass rounded-xl p-4">
        <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">Holographic Load (24h)</div>
        <ResponsiveContainer width="100%" height={100}>
          <AreaChart data={areaData}>
            <defs>
              <linearGradient id="holoGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="t" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="val" stroke="#00d4ff" strokeWidth={2} fill="url(#holoGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bar chart */}
      <div className="glass rounded-xl p-4">
        <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">Node Performance</div>
        <ResponsiveContainer width="100%" height={90}>
          <BarChart data={barData} barSize={16}>
            <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="v" fill="#00d4ff" radius={[4, 4, 0, 0]} opacity={0.8} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Radar */}
      <div className="glass rounded-xl p-4">
        <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">AI System Radar</div>
        <ResponsiveContainer width="100%" height={140}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#00d4ff22" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10 }} />
            <Radar dataKey="A" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.15} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
