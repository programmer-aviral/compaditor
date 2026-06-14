import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const MONTHLY_DATA = Array.from({ length: 12 }, (_, i) => ({
  month: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i],
  revenue: 120 + i * 18 + Math.sin(i) * 12,
  growth: 8 + i * 1.2 + Math.cos(i) * 2,
  opportunities: 8 + Math.floor(i * 0.8 + Math.random() * 3),
  threats: 4 + Math.floor(Math.sin(i * 0.5) * 2 + 2),
}));

const KPI_CARDS = [
  { label: 'Revenue Impact', value: '+$2.4M', sub: 'Projected Q4', color: '#10B981', icon: '▲', trend: '+18%', trendColor: '#10B981' },
  { label: 'Market Opportunities', value: '17', sub: '+4 this week', color: '#00D9FF', icon: '◆', trend: '+30%', trendColor: '#10B981' },
  { label: 'Threat Score', value: '68/100', sub: 'Monitor closely', color: '#F59E0B', icon: '⚠', trend: '+5pts', trendColor: '#EF4444' },
  { label: 'Agent Efficiency', value: '94.7%', sub: 'All systems green', color: '#7C3AED', icon: '◈', trend: '+2.1%', trendColor: '#10B981' },
  { label: 'Strategic Health', value: '87/100', sub: 'Above target', color: '#00D9FF', icon: '◎', trend: '+3pts', trendColor: '#10B981' },
  { label: 'AI Confidence', value: '94.7%', sub: 'Model accuracy', color: '#EC4899', icon: '◗', trend: 'Stable', trendColor: '#94A3B8' },
  { label: 'Growth Forecast', value: '+34%', sub: 'YoY projected', color: '#10B981', icon: '◆', trend: 'Strong', trendColor: '#10B981' },
  { label: 'Competitive Index', value: '72.4', sub: 'vs 847 competitors', color: '#F59E0B', icon: '⬡', trend: '+8.2%', trendColor: '#10B981' },
];

const INSIGHTS = [
  { type: 'OPPORTUNITY', msg: 'Salesforce pricing cut creates $3.2M switching opportunity in SMB market', color: '#10B981', priority: 'HIGH' },
  { type: 'THREAT', msg: 'OpenAI enterprise expansion targeting your top 20 accounts — immediate action required', color: '#EF4444', priority: 'CRITICAL' },
  { type: 'RECOMMENDATION', msg: 'Launch competitive upgrade campaign in next 14 days to capture displaced users', color: '#00D9FF', priority: 'ACTION' },
  { type: 'INSIGHT', msg: 'AI CRM sector growing 340% YoY — first mover advantage window closing in Q2', color: '#F59E0B', priority: 'MEDIUM' },
];

export function ExecutiveDashboard() {
  const [autonomousMode, setAutonomousMode] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: '#04040D', padding: 28 }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 1000, height: 300, background: 'radial-gradient(ellipse, rgba(0,217,255,0.05), rgba(124,58,237,0.03), transparent)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(0,217,255,0.12)', border: '1px solid rgba(0,217,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>▲</div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#E2E8F0' }}>Executive Command Center</h1>
              <p style={{ fontSize: 12.5, color: '#475569' }}>CEO Intelligence Dashboard · Real-time strategic overview</p>
            </div>
          </div>

          {/* Autonomous Mode Toggle */}
          <div className="glass cyber-border" style={{ borderRadius: 14, padding: '12px 20px' }}>
            <div style={{ fontSize: 10, color: '#475569', fontFamily: 'JetBrains Mono, monospace', marginBottom: 8, letterSpacing: '0.1em' }}>OPERATION MODE</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setAutonomousMode(false)} style={{
                padding: '7px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600,
                background: !autonomousMode ? 'rgba(0,217,255,0.15)' : 'transparent',
                color: !autonomousMode ? '#00D9FF' : '#475569',
                outline: !autonomousMode ? '1px solid rgba(0,217,255,0.35)' : '1px solid transparent',
                transition: 'all 0.2s',
              }}>◉ MANUAL</button>
              <button onClick={() => setAutonomousMode(true)} style={{
                padding: '7px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 700,
                background: autonomousMode ? 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(0,217,255,0.15))' : 'transparent',
                color: autonomousMode ? '#10B981' : '#475569',
                outline: autonomousMode ? '1px solid rgba(16,185,129,0.4)' : '1px solid transparent',
                transition: 'all 0.2s',
                animation: autonomousMode ? 'pulse-glow 2s infinite' : undefined,
              }}>⚡ AUTONOMOUS</button>
            </div>
            {autonomousMode && (
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#10B981', animation: 'pulse-glow 1s infinite' }} />
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: '#10B981' }}>AGENTS OPERATING AUTONOMOUSLY</span>
              </div>
            )}
          </div>
        </div>

        {/* KPI Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
          {KPI_CARDS.slice(0, 4).map((kpi, i) => (
            <div key={kpi.label} className="glass cyber-border kpi-card" style={{ borderRadius: 14, padding: '18px 16px', animation: `fade-in-up 0.5s ease ${i * 0.07}s forwards`, opacity: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: `${kpi.color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, color: kpi.color }}>{kpi.icon}</div>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: kpi.trendColor, background: `${kpi.trendColor}12`, padding: '3px 7px', borderRadius: 5 }}>{kpi.trend}</span>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 26, fontWeight: 800, color: kpi.color, lineHeight: 1, textShadow: `0 0 20px ${kpi.color}50` }}>{kpi.value}</div>
              <div style={{ fontSize: 11.5, fontWeight: 600, color: '#E2E8F0', marginTop: 5 }}>{kpi.label}</div>
              <div style={{ fontSize: 10.5, color: '#475569', marginTop: 2 }}>{kpi.sub}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
          {KPI_CARDS.slice(4, 8).map((kpi, i) => (
            <div key={kpi.label} className="glass kpi-card" style={{ borderRadius: 14, padding: '16px', animation: `fade-in-up 0.5s ease ${(i + 4) * 0.07}s forwards`, opacity: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 12, color: '#64748B' }}>{kpi.label}</span>
                <span style={{ fontSize: 11, color: kpi.trendColor, fontFamily: 'JetBrains Mono, monospace' }}>{kpi.trend}</span>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 20, fontWeight: 700, color: kpi.color }}>{kpi.value}</div>
              <div style={{ fontSize: 10.5, color: '#475569', marginTop: 2 }}>{kpi.sub}</div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16, marginBottom: 16 }}>
          {/* Revenue Chart */}
          <div className="glass cyber-border" style={{ borderRadius: 16, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#E2E8F0' }}>Revenue Impact & Growth Forecast</div>
                <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>12-month projection with AI confidence intervals</div>
              </div>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, padding: '4px 10px', borderRadius: 5, background: 'rgba(16,185,129,0.1)', color: '#10B981', height: 'fit-content' }}>LIVE</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={MONTHLY_DATA}>
                <defs>
                  <linearGradient id="rev-g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D9FF" stopOpacity="0.3" />
                    <stop offset="95%" stopColor="#00D9FF" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="grow-g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity="0.3" />
                    <stop offset="95%" stopColor="#10B981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#0D1223', border: '1px solid rgba(0,217,255,0.15)', borderRadius: 8, color: '#E2E8F0', fontSize: 11 }} />
                <Area type="monotone" dataKey="revenue" fill="url(#rev-g)" stroke="#00D9FF" strokeWidth={2} name="Revenue ($K)" />
                <Area type="monotone" dataKey="growth" fill="url(#grow-g)" stroke="#10B981" strokeWidth={1.5} name="Growth %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Strategic Health Score */}
          <div className="glass cyber-border" style={{ borderRadius: 16, padding: 20 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#E2E8F0', marginBottom: 16 }}>Strategic Health Score</div>
            {[
              { label: 'Competitive Position', score: 87, color: '#00D9FF' },
              { label: 'Market Opportunity', score: 94, color: '#10B981' },
              { label: 'AI Advantage', score: 91, color: '#7C3AED' },
              { label: 'Threat Exposure', score: 68, color: '#F59E0B' },
              { label: 'Revenue Health', score: 82, color: '#EC4899' },
              { label: 'Agent Performance', score: 97, color: '#10B981' },
            ].map(s => (
              <div key={s.label} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 11.5, color: '#94A3B8' }}>{s.label}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: s.color, fontWeight: 600 }}>{s.score}/100</span>
                </div>
                <div style={{ height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 3 }}>
                  <div style={{ height: '100%', width: `${s.score}%`, background: `linear-gradient(90deg, ${s.color}, ${s.color}88)`, borderRadius: 3, boxShadow: `0 0 8px ${s.color}40` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="glass" style={{ borderRadius: 16, padding: 20 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: '#E2E8F0', marginBottom: 16 }}>Executive AI Insights</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            {INSIGHTS.map((ins, i) => (
              <div key={i} style={{ padding: '14px 16px', borderRadius: 12, background: `${ins.color}06`, border: `1px solid ${ins.color}20`, display: 'flex', gap: 12 }}>
                <div style={{ width: 4, borderRadius: 2, background: ins.color, flexShrink: 0 }} />
                <div>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, padding: '2px 7px', borderRadius: 4, background: `${ins.color}18`, color: ins.color, fontWeight: 700 }}>{ins.type}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: ins.color }}>{ins.priority}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: '#94A3B8', lineHeight: 1.6 }}>{ins.msg}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
