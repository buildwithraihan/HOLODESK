import HoloCard from '../components/HoloCard'
import AnalyticsPanel from '../components/AnalyticsPanel'
import { TrendingUp, AlertTriangle, CheckCircle, Info } from 'lucide-react'

const insights = [
  { icon: TrendingUp, text: 'Holographic throughput increased 12% this session', type: 'positive', color: '#10b981' },
  { icon: AlertTriangle, text: 'Data Layer node showing elevated latency (42ms)', type: 'warning', color: '#f59e0b' },
  { icon: CheckCircle, text: 'All 5 AI nodes operating within optimal parameters', type: 'positive', color: '#10b981' },
  { icon: Info, text: 'Recommend recalibrating projection axis at next maintenance window', type: 'info', color: '#00d4ff' },
]

export default function Analytics() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-slate-200">Analytics Dashboard</h2>
        <p className="text-xs text-slate-600">AI-generated insights · Real-time holographic metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Charts */}
        <div className="lg:col-span-2">
          <AnalyticsPanel />
        </div>

        {/* AI Insights */}
        <div className="space-y-4">
          <HoloCard>
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">AI Insights</div>
            <div className="space-y-3">
              {insights.map((ins, i) => {
                const Icon = ins.icon
                return (
                  <div key={i} className="flex gap-2.5 p-2.5 rounded-lg"
                    style={{ background: `${ins.color}08`, border: `1px solid ${ins.color}22` }}>
                    <Icon size={14} style={{ color: ins.color }} className="shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-400 leading-relaxed">{ins.text}</p>
                  </div>
                )
              })}
            </div>
          </HoloCard>

          <HoloCard>
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">Predictions</div>
            <div className="space-y-3">
              {[
                { label: 'Next 1h load', value: '78%', trend: 'stable' },
                { label: 'AI accuracy (24h)', value: '95.1%', trend: 'up' },
                { label: 'Node failures', value: '0.2%', trend: 'down' },
              ].map(p => (
                <div key={p.label} className="flex justify-between items-center">
                  <span className="text-xs text-slate-500">{p.label}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-mono holo-text">{p.value}</span>
                    <span className="text-xs" style={{
                      color: p.trend === 'up' ? '#10b981' : p.trend === 'down' ? '#ef4444' : '#94a3b8'
                    }}>
                      {p.trend === 'up' ? '↑' : p.trend === 'down' ? '↓' : '→'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </HoloCard>
        </div>
      </div>
    </div>
  )
}
