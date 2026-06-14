import React, { useState } from 'react';

const AGENTS = [
  {
    id: 'monitoring', label: 'Monitoring Agent', color: '#00D9FF', icon: '◎',
    status: 'ACTIVE', confidence: 98, tasks: 142, memory: '2.1 GB',
    uptime: '99.97%', requestsPerMin: 847,
    description: 'Continuously monitors 847 data sources for competitor activities, pricing changes, and market events.',
    logs: [
      { time: '09:47:23', type: 'DETECT', msg: 'Salesforce pricing change: $75 → $55/mo', color: '#EF4444' },
      { time: '09:42:11', type: 'SCAN', msg: 'Anthropic enterprise page update detected', color: '#F59E0B' },
      { time: '09:38:05', type: 'ALERT', msg: 'OpenAI ChatGPT Enterprise traffic spike +340%', color: '#EF4444' },
      { time: '09:31:44', type: 'INFO', msg: 'Routine scan complete — 847 sources checked', color: '#00D9FF' },
      { time: '09:25:17', msg: 'HubSpot blog: "AI-powered CRM" published', type: 'DETECT', color: '#F59E0B' },
    ],
  },
  {
    id: 'social', label: 'Social Intelligence Agent', color: '#7C3AED', icon: '◈',
    status: 'ACTIVE', confidence: 92, tasks: 89, memory: '1.8 GB',
    uptime: '99.91%', requestsPerMin: 423,
    description: 'Monitors Twitter/X, LinkedIn, Reddit, and 9 other platforms for brand mentions and competitor signals.',
    logs: [
      { time: '09:45:02', type: 'VIRAL', msg: 'Thread about Salesforce outage: 18K engagements', color: '#EC4899' },
      { time: '09:40:33', type: 'TREND', msg: '"AI CRM" trending on LinkedIn — 42K posts today', color: '#7C3AED' },
      { time: '09:35:14', type: 'MENTION', msg: 'CompetitorMind AI mentioned 127 times (24h)', color: '#7C3AED' },
      { time: '09:28:58', type: 'INFO', msg: 'Reddit thread analysis: 89% positive sentiment', color: '#10B981' },
    ],
  },
  {
    id: 'sentiment', label: 'Sentiment Agent', color: '#10B981', icon: '◗',
    status: 'ACTIVE', confidence: 96, tasks: 214, memory: '3.2 GB',
    uptime: '99.98%', requestsPerMin: 1204,
    description: 'Deep NLP analysis of customer sentiment across all touchpoints and competitor channels.',
    logs: [
      { time: '09:47:01', type: 'POSITIVE', msg: 'Brand sentiment: 88% positive (+5.2% WoW)', color: '#10B981' },
      { time: '09:43:28', type: 'NEGATIVE', msg: 'Salesforce NPS drop detected: 42 → 38', color: '#EF4444' },
      { time: '09:39:15', type: 'NEUTRAL', msg: 'HubSpot reviews stable at 4.2★', color: '#94A3B8' },
      { time: '09:34:52', type: 'INSIGHT', msg: 'Customers prefer "ease of use" narrative', color: '#F59E0B' },
    ],
  },
  {
    id: 'strategy', label: 'Strategy Agent', color: '#F59E0B', icon: '◆',
    status: 'ACTIVE', confidence: 94, tasks: 47, memory: '4.1 GB',
    uptime: '99.85%', requestsPerMin: 234,
    description: 'Generates strategic recommendations using Monte Carlo simulations and game theory models.',
    logs: [
      { time: '09:46:30', type: 'GENERATE', msg: 'Generated 4 counter-strategies for SF price cut', color: '#F59E0B' },
      { time: '09:41:17', type: 'SIMULATE', msg: 'Price war simulation: 10,000 scenarios run', color: '#F59E0B' },
      { time: '09:37:44', type: 'RECOMMEND', msg: 'Priority: Launch student plan at $19/mo', color: '#10B981' },
      { time: '09:30:23', type: 'RISK', msg: 'Risk assessment: Medium — recommend action now', color: '#EF4444' },
    ],
  },
  {
    id: 'executive', label: 'Executive Agent', color: '#EC4899', icon: '▲',
    status: 'ACTIVE', confidence: 97, tasks: 28, memory: '1.4 GB',
    uptime: '99.99%', requestsPerMin: 89,
    description: 'Compiles executive summaries, board reports, and strategic briefings for C-suite consumption.',
    logs: [
      { time: '09:45:55', type: 'REPORT', msg: 'Weekly board briefing compiled — 94.7% confidence', color: '#EC4899' },
      { time: '09:38:22', type: 'BRIEF', msg: 'CEO alert: Critical competitor action detected', color: '#EF4444' },
      { time: '09:28:40', type: 'SUMMARY', msg: 'Q3 competitive landscape summary ready', color: '#EC4899' },
      { time: '09:15:18', type: 'FORECAST', msg: 'Revenue impact forecast: +$2.4M opportunity', color: '#10B981' },
    ],
  },
];

function LogTypeTag({ type, color }: { type: string; color: string }) {
  return (
    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, padding: '2px 6px', borderRadius: 4, background: `${color}18`, color, fontWeight: 700, letterSpacing: '0.08em' }}>{type}</span>
  );
}

export function AgentOperations() {
  const [selected, setSelected] = useState(AGENTS[0].id);
  const agent = AGENTS.find(a => a.id === selected)!;

  return (
    <div style={{ minHeight: '100vh', background: '#04040D', padding: 28 }}>
      {/* Ambient top glow */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 600, height: 200, background: 'radial-gradient(ellipse, rgba(16,185,129,0.06), transparent)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(0,217,255,0.12)', border: '1px solid rgba(0,217,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: '#00D9FF' }}>◈</div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#E2E8F0' }}>Agent Operations Center</h1>
              <p style={{ fontSize: 12.5, color: '#475569' }}>5 autonomous agents · Real-time reasoning · Live memory monitoring</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: 24, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', animation: 'pulse-glow 1.5s infinite', boxShadow: '0 0 10px #10B981' }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#10B981', fontWeight: 600 }}>ALL 5 AGENTS OPERATIONAL</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 16 }}>
          {/* Agent List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {AGENTS.map(ag => (
              <button key={ag.id} onClick={() => setSelected(ag.id)} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                borderRadius: 12, border: 'none', cursor: 'pointer', textAlign: 'left',
                background: selected === ag.id ? `${ag.color}12` : 'rgba(255,255,255,0.02)',
                outline: selected === ag.id ? `1px solid ${ag.color}35` : '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.18s',
              }}>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: `${ag.color}15`, border: `1.5px solid ${ag.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, color: ag.color, flexShrink: 0 }}>
                  {ag.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: selected === ag.id ? ag.color : '#E2E8F0', marginBottom: 3 }}>{ag.label}</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#10B981', animation: 'pulse-glow 2s infinite', marginTop: 2 }} />
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: '#10B981' }}>ACTIVE</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 700, color: ag.color }}>{ag.confidence}%</div>
                  <div style={{ fontSize: 9.5, color: '#475569' }}>confidence</div>
                </div>
              </button>
            ))}
          </div>

          {/* Agent Detail */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Top stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {[
                { label: 'Tasks Completed', value: agent.tasks.toString(), color: agent.color },
                { label: 'Confidence', value: `${agent.confidence}%`, color: '#10B981' },
                { label: 'Uptime', value: agent.uptime, color: '#00D9FF' },
                { label: 'Req/min', value: agent.requestsPerMin.toString(), color: '#7C3AED' },
              ].map(s => (
                <div key={s.label} className="glass cyber-border" style={{ borderRadius: 12, padding: '14px 16px' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: '#64748B', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {/* Agent Info */}
              <div className="glass cyber-border" style={{ borderRadius: 14, padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: `${agent.color}15`, border: `2px solid ${agent.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, animation: 'neural-pulse 3s infinite' }}>{agent.icon}</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: agent.color }}>{agent.label}</div>
                    <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>{agent.description}</div>
                  </div>
                </div>

                {/* Memory usage */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 11, color: '#64748B' }}>Memory Usage</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: agent.color }}>{agent.memory}</span>
                  </div>
                  <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                    <div style={{ height: '100%', width: '68%', background: `linear-gradient(90deg, ${agent.color}, #7C3AED)`, borderRadius: 2, animation: 'shimmer 2s linear infinite', backgroundSize: '200% auto' }} />
                  </div>
                </div>

                {/* Neural activity simulation */}
                <div>
                  <div style={{ fontSize: 10, color: '#475569', marginBottom: 8, fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em' }}>NEURAL ACTIVITY</div>
                  <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 40 }}>
                    {Array.from({ length: 30 }).map((_, i) => {
                      const h = 20 + Math.sin(i * 0.7 + Date.now() * 0.001) * 15 + Math.random() * 5;
                      return (
                        <div key={i} style={{
                          width: 4, height: Math.max(4, h), borderRadius: 2,
                          background: `${agent.color}${Math.floor(40 + i * 3).toString(16).padStart(2, '0')}`,
                          animation: `neural-pulse ${1 + Math.random()}s ease-in-out infinite`,
                          animationDelay: `${i * 0.05}s`,
                        }} />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Reasoning Log */}
              <div className="glass" style={{ borderRadius: 14, padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justify: 'space-between', gap: 8, marginBottom: 14 }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#64748B', letterSpacing: '0.1em' }}>DECISION LOG</div>
                  <div style={{ marginLeft: 'auto', display: 'flex', gap: 5, alignItems: 'center' }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: agent.color, animation: 'pulse-glow 1s infinite' }} />
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: agent.color }}>RECORDING</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 280, overflowY: 'auto' }}>
                  {agent.logs.map((log, i) => (
                    <div key={i} style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(0,0,0,0.3)', border: `1px solid ${log.color}18` }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: '#334155' }}>{log.time}</span>
                        <LogTypeTag type={log.type} color={log.color} />
                      </div>
                      <div style={{ fontSize: 11.5, color: '#94A3B8', lineHeight: 1.5 }}>{log.msg}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Thinking visualization */}
            <div className="glass" style={{ borderRadius: 14, padding: 18 }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#475569', marginBottom: 12, letterSpacing: '0.1em' }}>REAL-TIME REASONING PIPELINE</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                {['Data Ingestion', 'Pattern Recognition', 'Cross-Reference', 'Hypothesis', 'Decision', 'Output'].map((step, i) => (
                  <React.Fragment key={step}>
                    <div style={{
                      flex: 1, padding: '8px 10px', borderRadius: 8, textAlign: 'center',
                      background: i < 4 ? `${agent.color}12` : i === 4 ? `${agent.color}25` : 'rgba(16,185,129,0.12)',
                      border: `1px solid ${i < 4 ? `${agent.color}20` : i === 4 ? `${agent.color}40` : 'rgba(16,185,129,0.25)'}`,
                    }}>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: i < 4 ? agent.color : i === 4 ? '#fff' : '#10B981', fontWeight: i >= 4 ? 700 : 400 }}>{step}</div>
                      <div style={{ height: 2, background: i <= 4 ? agent.color : '#10B981', borderRadius: 1, marginTop: 6, opacity: 0.5, animation: `shimmer ${1 + i * 0.2}s linear infinite`, backgroundSize: '200% auto' }} />
                    </div>
                    {i < 5 && <div style={{ fontSize: 14, color: '#334155', padding: '0 4px' }}>›</div>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
