import React, { useState } from 'react';

const ALERTS = [
  { id: 1, type: 'PRICING', title: 'Salesforce cuts pricing by 27%', body: 'Salesforce lowered enterprise plan from $75 to $55/mo. Affects 3 of your top 10 accounts. Immediate strategic response required.', time: '2 min ago', severity: 'CRITICAL', color: '#EF4444', icon: '💰', source: 'Monitoring Agent', read: false },
  { id: 2, type: 'FEATURE', title: 'OpenAI GPT-5 Enterprise announcement', body: 'OpenAI published a teaser for GPT-5 Enterprise with advanced reasoning capabilities. Product roadmap comparison needed.', time: '8 min ago', severity: 'HIGH', color: '#EC4899', icon: '🚀', source: 'Social Agent', read: false },
  { id: 3, type: 'OPPORTUNITY', title: 'Competitor customer satisfaction dip', body: 'Salesforce NPS dropped from 42 to 38 this quarter. Customer churn spike detected — acquisition window open.', time: '15 min ago', severity: 'OPPORTUNITY', color: '#10B981', icon: '💡', source: 'Sentiment Agent', read: false },
  { id: 4, type: 'SOCIAL', title: 'Viral thread about HubSpot outage', body: '18K engagements on thread criticizing HubSpot uptime issues. Opportunity to position on reliability metrics.', time: '23 min ago', severity: 'MEDIUM', color: '#F59E0B', icon: '📱', source: 'Social Agent', read: true },
  { id: 5, type: 'MARKET', title: 'Gartner AI CRM Market Report published', body: 'New analyst report predicts AI CRM market to hit $28B by 2027 — 340% growth. Positions your category favorably.', time: '31 min ago', severity: 'INSIGHT', color: '#00D9FF', icon: '📊', source: 'Trend Agent', read: true },
  { id: 6, type: 'REGULATORY', title: 'EU AI Act compliance deadline approaching', body: 'New EU AI Act requirements take effect Q2 2025. Enterprise customers in EU will require compliance documentation.', time: '45 min ago', severity: 'WATCH', color: '#7C3AED', icon: '⚖️', source: 'Monitoring Agent', read: true },
  { id: 7, type: 'COMPETITOR', title: 'Anthropic Claude 3.5 Opus launched', body: 'Anthropic released their most capable model yet. 200K context window and Computer Use capabilities. Feature gap assessment needed.', time: '1 hr ago', severity: 'HIGH', color: '#EC4899', icon: '🤖', source: 'Monitoring Agent', read: true },
  { id: 8, type: 'CUSTOMER', title: 'Customer sentiment spike detected', body: 'Brand sentiment increased to 88% positive (+5.2% WoW). LinkedIn posts praising your AI capabilities trending.', time: '2 hr ago', severity: 'POSITIVE', color: '#10B981', icon: '❤️', source: 'Sentiment Agent', read: true },
];

const SEV_COLORS: Record<string, string> = {
  CRITICAL: '#EF4444', HIGH: '#EC4899', MEDIUM: '#F59E0B', OPPORTUNITY: '#10B981',
  INSIGHT: '#00D9FF', WATCH: '#7C3AED', POSITIVE: '#10B981',
};

export function AlertCenter() {
  const [filter, setFilter] = useState<string>('ALL');
  const [readFilter, setReadFilter] = useState<'ALL' | 'UNREAD'>('ALL');

  const filters = ['ALL', 'CRITICAL', 'HIGH', 'OPPORTUNITY', 'MEDIUM'];
  const filtered = ALERTS.filter(a => {
    if (filter !== 'ALL' && a.severity !== filter) return false;
    if (readFilter === 'UNREAD' && a.read) return false;
    return true;
  });

  return (
    <div style={{ minHeight: '100vh', background: '#04040D', padding: 28 }}>
      <div style={{ position: 'absolute', top: 0, left: '40%', width: 600, height: 250, background: 'radial-gradient(ellipse, rgba(239,68,68,0.05), transparent)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, animation: 'pulse-glow 2s infinite', color: '#EF4444' }}>◉</div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: '#E2E8F0' }}>Alert Center</h1>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, padding: '3px 8px', borderRadius: 10, background: 'rgba(239,68,68,0.15)', color: '#EF4444', fontWeight: 700 }}>{ALERTS.filter(a => !a.read).length} NEW</span>
              </div>
              <p style={{ fontSize: 12.5, color: '#475569' }}>Mission control intelligence feed · Real-time threat monitoring</p>
            </div>
          </div>
          {/* Stats */}
          <div style={{ display: 'flex', gap: 20 }}>
            {[{ l: 'Critical', v: ALERTS.filter(a => a.severity === 'CRITICAL').length.toString(), c: '#EF4444' }, { l: 'High', v: ALERTS.filter(a => a.severity === 'HIGH').length.toString(), c: '#EC4899' }, { l: 'Opportunities', v: ALERTS.filter(a => a.severity === 'OPPORTUNITY').length.toString(), c: '#10B981' }].map(s => (
              <div key={s.l} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 700, color: s.c }}>{s.v}</div>
                <div style={{ fontSize: 10, color: '#475569' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16 }}>
          {/* Alert List */}
          <div>
            {/* Filters */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, alignItems: 'center' }}>
              {filters.map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: '6px 12px', borderRadius: 7, border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 600,
                  background: filter === f ? `${SEV_COLORS[f] || '#00D9FF'}15` : 'rgba(255,255,255,0.03)',
                  color: filter === f ? (SEV_COLORS[f] || '#00D9FF') : '#64748B',
                  outline: filter === f ? `1px solid ${SEV_COLORS[f] || '#00D9FF'}35` : '1px solid rgba(255,255,255,0.06)',
                  transition: 'all 0.18s', fontFamily: 'JetBrains Mono, monospace',
                }}>{f}</button>
              ))}
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                {['ALL', 'UNREAD'].map(f => (
                  <button key={f} onClick={() => setReadFilter(f as any)} style={{
                    padding: '6px 10px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 10,
                    background: readFilter === f ? 'rgba(0,217,255,0.1)' : 'transparent',
                    color: readFilter === f ? '#00D9FF' : '#475569',
                    outline: readFilter === f ? '1px solid rgba(0,217,255,0.25)' : '1px solid transparent',
                    fontFamily: 'JetBrains Mono, monospace', transition: 'all 0.18s',
                  }}>{f}</button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filtered.map((alert, i) => (
                <div key={alert.id} className="glass cyber-border" style={{
                  borderRadius: 14, padding: '16px 20px', cursor: 'pointer', transition: 'all 0.2s',
                  borderLeft: `3px solid ${alert.color}`,
                  opacity: alert.read ? 0.7 : 1,
                  animation: `slide-in-right 0.35s ease ${i * 0.05}s forwards`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: `${alert.color}12`, border: `1.5px solid ${alert.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{alert.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                        {!alert.read && <div style={{ width: 6, height: 6, borderRadius: '50%', background: alert.color, boxShadow: `0 0 8px ${alert.color}` }} />}
                        <span style={{ fontSize: 14, fontWeight: 700, color: '#E2E8F0' }}>{alert.title}</span>
                        <span style={{ marginLeft: 'auto', fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, padding: '3px 8px', borderRadius: 4, background: `${alert.color}15`, color: alert.color, fontWeight: 700 }}>{alert.severity}</span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: '#334155' }}>{alert.time}</span>
                      </div>
                      <div style={{ fontSize: 12.5, color: '#94A3B8', lineHeight: 1.6, marginBottom: 8 }}>{alert.body}</div>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: '#334155' }}>SOURCE: <span style={{ color: '#64748B' }}>{alert.source}</span></span>
                        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
                          <button style={{ padding: '4px 10px', borderRadius: 5, border: 'none', cursor: 'pointer', fontSize: 10.5, background: `${alert.color}12`, color: alert.color, fontWeight: 600 }}>Investigate</button>
                          <button style={{ padding: '4px 10px', borderRadius: 5, border: 'none', cursor: 'pointer', fontSize: 10.5, background: 'rgba(16,185,129,0.1)', color: '#10B981' }}>Take Action</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Priority breakdown */}
            <div className="glass" style={{ borderRadius: 16, padding: 16 }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, color: '#64748B', letterSpacing: '0.1em', marginBottom: 14 }}>PRIORITY DISTRIBUTION</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[{ l: 'Critical', c: '#EF4444', n: 1 }, { l: 'High', c: '#EC4899', n: 2 }, { l: 'Medium', c: '#F59E0B', n: 1 }, { l: 'Opportunity', c: '#10B981', n: 2 }, { l: 'Insight', c: '#00D9FF', n: 1 }, { l: 'Watch', c: '#7C3AED', n: 1 }].map(item => (
                  <div key={item.l} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.c, flexShrink: 0 }} />
                    <span style={{ fontSize: 11, color: '#64748B', flex: 1 }}>{item.l}</span>
                    <div style={{ width: 60, height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                      <div style={{ height: '100%', width: `${item.n / ALERTS.length * 100}%`, background: item.c, borderRadius: 2 }} />
                    </div>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: item.c, width: 12 }}>{item.n}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alert velocity */}
            <div className="glass" style={{ borderRadius: 16, padding: 16 }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, color: '#64748B', letterSpacing: '0.1em', marginBottom: 14 }}>ALERT VELOCITY (24H)</div>
              <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 50 }}>
                {Array.from({ length: 24 }, (_, i) => {
                  const h = 5 + Math.abs(Math.sin(i * 0.8) * 35) + (i > 18 ? 20 : 0);
                  return <div key={i} style={{ flex: 1, height: h, borderRadius: '2px 2px 0 0', background: i > 20 ? '#EF4444' : i > 16 ? '#F59E0B' : 'rgba(0,217,255,0.3)' }} />;
                })}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#334155' }}>00:00</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#334155' }}>NOW</span>
              </div>
            </div>

            {/* Sources breakdown */}
            <div className="glass" style={{ borderRadius: 16, padding: 16 }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, color: '#64748B', letterSpacing: '0.1em', marginBottom: 14 }}>AGENT ACTIVITY</div>
              {[
                { agent: 'Monitoring Agent', count: 4, color: '#00D9FF' },
                { agent: 'Social Agent', count: 2, color: '#7C3AED' },
                { agent: 'Sentiment Agent', count: 2, color: '#10B981' },
                { agent: 'Trend Agent', count: 1, color: '#F59E0B' },
              ].map(a => (
                <div key={a.agent} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: a.color, animation: 'pulse-glow 2s infinite' }} />
                  <span style={{ fontSize: 11, color: '#64748B', flex: 1 }}>{a.agent}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, color: a.color, fontWeight: 600 }}>{a.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
