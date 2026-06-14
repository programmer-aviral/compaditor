import React, { useEffect, useRef, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts';

type Threat = 'Low' | 'Medium' | 'High' | 'Critical';
const THREAT_CFG: Record<Threat, { color: string; bg: string }> = {
  Low: { color: '#10B981', bg: 'rgba(16,185,129,0.1)' },
  Medium: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  High: { color: '#EF4444', bg: 'rgba(239,68,68,0.1)' },
  Critical: { color: '#EC4899', bg: 'rgba(236,72,153,0.12)' },
};

const COMPETITORS = [
  {
    name: 'Salesforce', ticker: 'CRM', logo: 'SF', logoColor: '#00A1E0', threat: 'High' as Threat,
    score: 82, market: 88, pricing: '$55/mo', pricingChange: -27,
    features: ['AI Einstein V3', 'Sales Cloud X', 'Slack Integration', 'Analytics Studio'],
    revenue: '$34.9B', employees: '79K',
    radar: [{ subject: 'AI', A: 80 }, { subject: 'Market', A: 90 }, { subject: 'UX', A: 75 }, { subject: 'Price', A: 85 }, { subject: 'Support', A: 70 }, { subject: 'Integrations', A: 88 }],
    recentActivity: 'Lowered pricing by 27% to undercut market',
    description: 'Enterprise CRM giant making aggressive moves into AI-first territory.',
  },
  {
    name: 'HubSpot', ticker: 'HUBS', logo: 'HS', logoColor: '#FF7A59', threat: 'Medium' as Threat,
    score: 68, market: 74, pricing: '$45/mo', pricingChange: 0,
    features: ['AI Content Hub', 'Free CRM Push', 'Breeze AI', 'Smart CMS'],
    revenue: '$2.6B', employees: '8.4K',
    radar: [{ subject: 'AI', A: 65 }, { subject: 'Market', A: 78 }, { subject: 'UX', A: 82 }, { subject: 'Price', A: 60 }, { subject: 'Support', A: 75 }, { subject: 'Integrations', A: 70 }],
    recentActivity: 'Launched Breeze AI across all product tiers',
    description: 'SMB-focused platform expanding upmarket with AI capabilities.',
  },
  {
    name: 'OpenAI', ticker: 'PRIV', logo: 'OA', logoColor: '#10A37F', threat: 'Critical' as Threat,
    score: 95, market: 95, pricing: 'Enterprise', pricingChange: 15,
    features: ['GPT-4o Enterprise', 'Custom Fine-tuning', 'Assistants API', 'Realtime API'],
    revenue: '$3.4B', employees: '1.7K',
    radar: [{ subject: 'AI', A: 98 }, { subject: 'Market', A: 92 }, { subject: 'UX', A: 88 }, { subject: 'Price', A: 78 }, { subject: 'Support', A: 90 }, { subject: 'Integrations', A: 95 }],
    recentActivity: 'ChatGPT Enterprise reached 1M+ business users',
    description: 'AI research leader rapidly expanding into enterprise SaaS.',
  },
  {
    name: 'Anthropic', ticker: 'PRIV', logo: 'AN', logoColor: '#CC785C', threat: 'High' as Threat,
    score: 88, market: 87, pricing: '$60/mo', pricingChange: 200,
    features: ['Claude 3.5 Opus', 'Computer Use', '200K Context', 'Claude API'],
    revenue: '$850M', employees: '500',
    radar: [{ subject: 'AI', A: 95 }, { subject: 'Market', A: 88 }, { subject: 'UX', A: 82 }, { subject: 'Price', A: 72 }, { subject: 'Support', A: 85 }, { subject: 'Integrations', A: 90 }],
    recentActivity: 'Released Computer Use API — first of its kind',
    description: 'Safety-focused AI company with rapidly growing enterprise adoption.',
  },
  {
    name: 'Notion AI', ticker: 'PRIV', logo: 'NO', logoColor: '#FFFFFF', threat: 'Low' as Threat,
    score: 45, market: 52, pricing: '$16/mo', pricingChange: 5,
    features: ['AI Writer', 'Smart Database', 'Q&A Bot', 'Auto-summary'],
    revenue: '$800M', employees: '600',
    radar: [{ subject: 'AI', A: 55 }, { subject: 'Market', A: 60 }, { subject: 'UX', A: 72 }, { subject: 'Price', A: 45 }, { subject: 'Support', A: 58 }, { subject: 'Integrations', A: 50 }],
    recentActivity: 'AI features available on all plans including free tier',
    description: 'Productivity platform with growing AI footprint in knowledge management.',
  },
  {
    name: 'Gong', ticker: 'PRIV', logo: 'GO', logoColor: '#6557FF', threat: 'Medium' as Threat,
    score: 60, market: 63, pricing: '$5K/mo', pricingChange: -10,
    features: ['Revenue AI', 'Deal Intelligence', 'Forecast AI', 'Engagement Graph'],
    revenue: '$200M', employees: '1.3K',
    radar: [{ subject: 'AI', A: 62 }, { subject: 'Market', A: 70 }, { subject: 'UX', A: 58 }, { subject: 'Price', A: 80 }, { subject: 'Support', A: 65 }, { subject: 'Integrations', A: 60 }],
    recentActivity: 'Cut enterprise pricing by 10% to retain customers',
    description: 'Revenue intelligence platform facing pricing pressure from competitors.',
  },
];

const BAR_DATA = COMPETITORS.map(c => ({ name: c.name.split(' ')[0], score: c.score, market: c.market }));

// Battlefield visualization
function BattlefieldMap({ competitors, selected }: { competitors: typeof COMPETITORS; selected: string | null }) {
  const positions = [
    { name: 'Salesforce', x: 82, y: 20, size: 55 }, { name: 'OpenAI', x: 92, y: 8, size: 38 },
    { name: 'HubSpot', x: 60, y: 38, size: 40 }, { name: 'Anthropic', x: 88, y: 35, size: 22 },
    { name: 'Gong', x: 55, y: 62, size: 18 }, { name: 'Notion AI', x: 38, y: 55, size: 25 },
    { name: 'Us', x: 72, y: 75, size: 32, special: true },
  ];

  return (
    <div style={{ position: 'relative', height: 220, background: 'rgba(0,0,0,0.3)', borderRadius: 12, border: '1px solid rgba(0,217,255,0.1)', overflow: 'hidden' }}>
      {/* Grid */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <pattern id="bgrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,217,255,0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bgrid)" />
        {/* Axis labels */}
        <text x="50%" y="98%" textAnchor="middle" fontSize="9" fill="#334155" fontFamily="JetBrains Mono">MARKET SHARE →</text>
        <text x="2" y="50%" textAnchor="middle" fontSize="9" fill="#334155" fontFamily="JetBrains Mono" transform="rotate(-90, 8, 110)">AI CAPABILITY →</text>
      </svg>

      {positions.map(pos => {
        const comp = competitors.find(c => c.name === pos.name);
        const threat = comp ? THREAT_CFG[comp.threat] : { color: '#00D9FF', bg: 'rgba(0,217,255,0.1)' };
        const isSelected = selected === pos.name;
        const isUs = (pos as any).special;
        const color = isUs ? '#00D9FF' : threat.color;

        return (
          <div key={pos.name} style={{
            position: 'absolute', left: `${pos.x}%`, top: `${pos.y}%`,
            transform: 'translate(-50%, -50%)',
          }}>
            {/* Pulse ring */}
            {(isUs || isSelected) && (
              <div style={{ position: 'absolute', borderRadius: '50%', border: `1px solid ${color}50`, width: pos.size + 20, height: pos.size + 20, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animation: 'ping-slow 2s infinite' }} />
            )}
            <div style={{
              width: pos.size, height: pos.size, borderRadius: '50%',
              background: isUs ? 'linear-gradient(135deg, rgba(0,217,255,0.3), rgba(124,58,237,0.3))' : `${color}20`,
              border: `${isSelected || isUs ? 2 : 1}px solid ${color}${isSelected || isUs ? 'AA' : '50'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s',
              boxShadow: (isSelected || isUs) ? `0 0 20px ${color}40` : 'none',
            }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: pos.size * 0.22, fontWeight: 700, color, textAlign: 'center', lineHeight: 1 }}>
                {isUs ? 'US' : (comp?.logo || pos.name.slice(0, 2))}
              </span>
            </div>
            <div style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: 4, whiteSpace: 'nowrap' }}>
              <span style={{ fontSize: 9, fontFamily: 'JetBrains Mono, monospace', color: isUs ? '#00D9FF' : '#64748B' }}>{pos.name}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CompetitorIntelligence() {
  const [selected, setSelected] = useState<string | null>(null);
  const comp = COMPETITORS.find(c => c.name === selected);

  return (
    <div style={{ minHeight: '100vh', background: '#04040D', padding: 28 }}>
      <div style={{ position: 'absolute', top: 0, right: 0, width: 500, height: 300, background: 'radial-gradient(ellipse at top right, rgba(239,68,68,0.06), transparent)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚔</div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#E2E8F0' }}>Competitor Intelligence</h1>
              <p style={{ fontSize: 12.5, color: '#475569' }}>Monitoring 6 competitors · 847 data sources · Real-time threat assessment</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['Low', 'Medium', 'High', 'Critical'] as Threat[]).map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 6, background: THREAT_CFG[t].bg, border: `1px solid ${THREAT_CFG[t].color}30` }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: THREAT_CFG[t].color }} />
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: THREAT_CFG[t].color }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Competitor cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {COMPETITORS.map(c => {
                const cfg = THREAT_CFG[c.threat];
                const isSelected = selected === c.name;
                return (
                  <div key={c.name} className="glass cyber-border kpi-card" onClick={() => setSelected(isSelected ? null : c.name)} style={{
                    borderRadius: 14, padding: 16, cursor: 'pointer',
                    outline: isSelected ? `1px solid ${cfg.color}50` : undefined,
                    boxShadow: isSelected ? `0 0 20px ${cfg.color}20` : undefined,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <div style={{ width: 36, height: 36, borderRadius: 8, background: `${c.logoColor}20`, border: `1px solid ${c.logoColor}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 700, color: c.logoColor }}>{c.logo}</div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: '#E2E8F0' }}>{c.name}</div>
                          <div style={{ fontSize: 10, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>{c.ticker}</div>
                        </div>
                      </div>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, padding: '3px 8px', borderRadius: 5, background: cfg.bg, color: cfg.color, fontWeight: 700 }}>{c.threat.toUpperCase()}</span>
                    </div>

                    <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
                      <div>
                        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 700, color: cfg.color }}>{c.score}</div>
                        <div style={{ fontSize: 9.5, color: '#475569' }}>Threat Score</div>
                      </div>
                      <div>
                        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 700, color: '#00D9FF' }}>{c.market}%</div>
                        <div style={{ fontSize: 9.5, color: '#475569' }}>Mkt Strength</div>
                      </div>
                      <div>
                        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700, color: c.pricingChange < 0 ? '#10B981' : c.pricingChange > 0 ? '#EF4444' : '#94A3B8' }}>
                          {c.pricingChange > 0 ? '+' : ''}{c.pricingChange !== 0 ? c.pricingChange + '%' : '—'}
                        </div>
                        <div style={{ fontSize: 9.5, color: '#475569' }}>Price Δ</div>
                      </div>
                    </div>

                    {/* Threat bar */}
                    <div style={{ height: 3, background: 'rgba(255,255,255,0.05)', borderRadius: 2, marginBottom: 10 }}>
                      <div style={{ height: '100%', width: `${c.score}%`, background: `linear-gradient(90deg, ${cfg.color}, ${cfg.color}88)`, borderRadius: 2 }} />
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                      {c.features.slice(0, 3).map(f => (
                        <span key={f} style={{ fontSize: 9.5, padding: '2px 7px', borderRadius: 4, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', color: '#64748B' }}>{f}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Battlefield */}
            <div className="glass" style={{ borderRadius: 14, padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#E2E8F0' }}>Competitive Battlefield</div>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: '#7C3AED', background: 'rgba(124,58,237,0.12)', padding: '2px 8px', borderRadius: 4 }}>X: Market Share · Y: AI Capability</span>
              </div>
              <BattlefieldMap competitors={COMPETITORS} selected={selected} />
            </div>

            {/* Bar chart */}
            <div className="glass" style={{ borderRadius: 14, padding: 18 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#E2E8F0', marginBottom: 14 }}>Threat Score vs Market Strength</div>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={BAR_DATA} barGap={4}>
                  <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0D1223', border: '1px solid rgba(0,217,255,0.15)', borderRadius: 8, color: '#E2E8F0', fontSize: 11 }} />
                  <Bar dataKey="score" fill="#EF4444" radius={[4, 4, 0, 0]} opacity={0.8} />
                  <Bar dataKey="market" fill="#00D9FF" radius={[4, 4, 0, 0]} opacity={0.6} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detail Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {comp ? (
              <>
                <div className="glass cyber-border" style={{ borderRadius: 16, padding: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: `${comp.logoColor}20`, border: `2px solid ${comp.logoColor}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: 16, fontWeight: 800, color: comp.logoColor }}>{comp.logo}</div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: '#E2E8F0' }}>{comp.name}</div>
                      <div style={{ fontSize: 11, color: '#475569' }}>Rev: {comp.revenue} · {comp.employees} employees</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: '#94A3B8', lineHeight: 1.6, marginBottom: 14 }}>{comp.description}</div>
                  <div style={{ padding: '10px 12px', borderRadius: 8, background: `${THREAT_CFG[comp.threat].color}08`, border: `1px solid ${THREAT_CFG[comp.threat].color}20`, marginBottom: 14 }}>
                    <div style={{ fontSize: 10, color: '#475569', marginBottom: 4, fontFamily: 'JetBrains Mono, monospace' }}>LATEST ACTIVITY</div>
                    <div style={{ fontSize: 12, color: THREAT_CFG[comp.threat].color }}>{comp.recentActivity}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {[{ l: 'Threat Level', v: comp.threat, c: THREAT_CFG[comp.threat].color }, { l: 'Pricing', v: comp.pricing, c: '#00D9FF' }, { l: 'Threat Score', v: comp.score + '/100', c: '#E2E8F0' }].map(row => (
                      <div key={row.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.02)' }}>
                        <span style={{ fontSize: 11, color: '#64748B' }}>{row.l}</span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: row.c, fontWeight: 600 }}>{row.v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Radar chart */}
                <div className="glass" style={{ borderRadius: 16, padding: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#94A3B8', marginBottom: 10 }}>Capability Radar</div>
                  <ResponsiveContainer width="100%" height={180}>
                    <RadarChart data={comp.radar}>
                      <PolarGrid stroke="rgba(0,217,255,0.1)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10 }} />
                      <Radar name={comp.name} dataKey="A" stroke={THREAT_CFG[comp.threat].color} fill={THREAT_CFG[comp.threat].color} fillOpacity={0.2} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </>
            ) : (
              <div className="glass" style={{ borderRadius: 16, padding: 24, textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>⚔</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#E2E8F0', marginBottom: 8 }}>Select a Competitor</div>
                <div style={{ fontSize: 12, color: '#475569' }}>Click any competitor card to see detailed intelligence, capability radar, and threat analysis</div>
              </div>
            )}

            {/* Threat summary */}
            <div className="glass" style={{ borderRadius: 16, padding: 16 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#94A3B8', marginBottom: 12 }}>Threat Summary</div>
              {(['Critical', 'High', 'Medium', 'Low'] as Threat[]).map(t => {
                const count = COMPETITORS.filter(c => c.threat === t).length;
                const cfg = THREAT_CFG[t];
                return (
                  <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: cfg.color, width: 55 }}>{t.toUpperCase()}</span>
                    <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
                      <div style={{ height: '100%', width: `${count / COMPETITORS.length * 100}%`, background: cfg.color, borderRadius: 3, boxShadow: `0 0 8px ${cfg.color}60` }} />
                    </div>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: cfg.color, width: 14 }}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
