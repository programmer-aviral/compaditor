import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from 'recharts';

const SCENARIOS = [
  {
    id: 'price-cut', trigger: 'Competitor lowered price by 27%', source: 'Salesforce',
    severity: 'HIGH', severityColor: '#EF4444', confidence: 94, detectedAt: '09:47 AM',
    responses: [
      { action: 'Launch Student Plan at $19/mo', impact: '+2,400 signups', risk: 'Low', priority: 'IMMEDIATE', roi: '+$1.8M' },
      { action: 'Improve onboarding (reduce TTV by 40%)', impact: '+18% retention', risk: 'Low', priority: 'WEEK 1', roi: '+$920K' },
      { action: 'Run targeted LinkedIn campaign', impact: '+320 enterprise leads', risk: 'Medium', priority: 'WEEK 1', roi: '+$640K' },
      { action: 'Announce roadmap with 25 new AI features', impact: 'Reduce churn 8%', risk: 'Low', priority: 'WEEK 2', roi: '+$480K' },
    ],
    impactData: [
      { name: 'Revenue', before: 100, after: 112 }, { name: 'Churn', before: 5.2, after: 3.8 },
      { name: 'Signups', before: 800, after: 1040 }, { name: 'NPS', before: 45, after: 52 },
    ],
    workflow: ['Threat Detected', 'Impact Analysis', 'Run Simulations', 'Strategy Generated', 'Review Required'],
  },
  {
    id: 'feature-launch', trigger: 'OpenAI launched enterprise AI assistant', source: 'OpenAI',
    severity: 'CRITICAL', severityColor: '#EC4899', confidence: 88, detectedAt: '09:31 AM',
    responses: [
      { action: 'Accelerate Q4 AI feature roadmap', impact: 'Feature parity by Nov', risk: 'Medium', priority: 'IMMEDIATE', roi: '+$2.1M' },
      { action: 'Publish competitive comparison page', impact: '+28% organic traffic', risk: 'Low', priority: 'WEEK 1', roi: '+$280K' },
      { action: 'Win-back campaign for at-risk accounts', impact: 'Retain $1.8M ARR', risk: 'Low', priority: 'WEEK 1', roi: '+$1.8M' },
      { action: 'Partner with G2/Gartner for coverage', impact: '3rd-party validation', risk: 'Low', priority: 'WEEK 2', roi: '+$500K' },
    ],
    impactData: [
      { name: 'Revenue', before: 100, after: 108 }, { name: 'Churn', before: 5.2, after: 4.5 },
      { name: 'Signups', before: 800, after: 920 }, { name: 'NPS', before: 45, after: 48 },
    ],
    workflow: ['Threat Detected', 'Market Analysis', 'Risk Modeling', 'Strategy Options', 'Recommendation'],
  },
  {
    id: 'market-entry', trigger: 'Google entering AI CRM market', source: 'Google',
    severity: 'CRITICAL', severityColor: '#EC4899', confidence: 79, detectedAt: '09:15 AM',
    responses: [
      { action: 'Emphasize data privacy & compliance', impact: 'Win regulated sectors', risk: 'Low', priority: 'IMMEDIATE', roi: '+$3.2M' },
      { action: 'Lock in 2-year enterprise contracts', impact: 'Secure $4.2M ARR', risk: 'Low', priority: 'IMMEDIATE', roi: '+$4.2M' },
      { action: 'Build 500+ integration ecosystem', impact: 'Lock-in advantage', risk: 'Medium', priority: 'Q1 2027', roi: '+$6.8M' },
      { action: 'Raise Series B with competitive narrative', impact: '$30M funding', risk: 'Medium', priority: 'Q4 2026', roi: 'Funding' },
    ],
    impactData: [
      { name: 'Revenue', before: 100, after: 95 }, { name: 'Churn', before: 5.2, after: 7.1 },
      { name: 'Signups', before: 800, after: 720 }, { name: 'NPS', before: 45, after: 44 },
    ],
    workflow: ['Threat Detected', 'Ecosystem Analysis', 'Defense Planning', 'Offense Strategy', 'Board Briefing'],
  },
];

const RISK_COLORS: Record<string, string> = { Low: '#10B981', Medium: '#F59E0B', High: '#EF4444' };
const PRIORITY_COLORS: Record<string, string> = { IMMEDIATE: '#EF4444', 'WEEK 1': '#F59E0B', 'WEEK 2': '#00D9FF', 'Q4 2026': '#7C3AED', 'Q1 2027': '#475569' };

export function StrategyWarRoom() {
  const [active, setActive] = useState(0);
  const [whatIf, setWhatIf] = useState(10);
  const scenario = SCENARIOS[active];

  // What-if simulation data
  const simData = Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    baseline: 100 + i * 3,
    withAction: 100 + i * 3 + (i > 2 ? (i - 2) * (whatIf * 0.5) : 0),
    competitor: 100 + i * 2.5,
  }));

  return (
    <div style={{ minHeight: '100vh', background: '#04040D', padding: 28 }}>
      <div style={{ position: 'absolute', top: 0, right: 0, width: 500, height: 400, background: 'radial-gradient(ellipse at top right, rgba(236,72,153,0.06), transparent)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: 400, height: 300, background: 'radial-gradient(ellipse at bottom left, rgba(239,68,68,0.04), transparent)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(236,72,153,0.12)', border: '1px solid rgba(236,72,153,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>◆</div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#E2E8F0' }}>Strategy War Room</h1>
              <p style={{ fontSize: 12.5, color: '#475569' }}>AI-driven threat response · Monte Carlo simulations · 10,000 scenarios/sec</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {SCENARIOS.map((s, i) => (
              <button key={s.id} onClick={() => setActive(i)} style={{
                padding: '8px 14px', borderRadius: 8, border: 'none', cursor: 'pointer',
                background: active === i ? `${s.severityColor}15` : 'rgba(255,255,255,0.03)',
                outline: active === i ? `1px solid ${s.severityColor}40` : '1px solid rgba(255,255,255,0.06)',
                color: active === i ? s.severityColor : '#64748B', fontSize: 12, fontWeight: active === i ? 600 : 400,
                transition: 'all 0.2s',
              }}>
                <span style={{ fontSize: 9, marginRight: 6, fontFamily: 'JetBrains Mono, monospace', padding: '1px 5px', borderRadius: 3, background: `${s.severityColor}20`, color: s.severityColor }}>{s.severity}</span>
                {s.source}
              </button>
            ))}
          </div>
        </div>

        {/* Threat Banner */}
        <div className="cyber-border" style={{ borderRadius: 14, padding: '14px 20px', marginBottom: 20, background: `${scenario.severityColor}08`, border: `1px solid ${scenario.severityColor}25` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: `${scenario.severityColor}15`, border: `2px solid ${scenario.severityColor}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, animation: 'pulse-glow 2s infinite', color: scenario.severityColor }}>⚠</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#E2E8F0', marginBottom: 3 }}>{scenario.trigger}</div>
              <div style={{ fontSize: 12, color: '#64748B' }}>Detected at {scenario.detectedAt} · Source: {scenario.source} · AI Confidence: <span style={{ color: '#10B981', fontWeight: 600 }}>{scenario.confidence}%</span></div>
            </div>
            <div style={{ display: 'flex', gap: 24 }}>
              {[{ l: 'Responses', v: scenario.responses.length.toString() }, { l: 'Confidence', v: `${scenario.confidence}%` }].map(s => (
                <div key={s.l} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 20, fontWeight: 700, color: scenario.severityColor }}>{s.v}</div>
                  <div style={{ fontSize: 10, color: '#475569' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Workflow Pipeline */}
            <div className="glass" style={{ borderRadius: 14, padding: 18 }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#475569', marginBottom: 14, letterSpacing: '0.1em' }}>AUTONOMOUS DECISION WORKFLOW</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                {scenario.workflow.map((step, i) => {
                  const done = i < scenario.workflow.length - 1;
                  const current2 = i === scenario.workflow.length - 1;
                  return (
                    <React.Fragment key={step}>
                      <div style={{ flex: 1, textAlign: 'center' }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: done ? 'rgba(16,185,129,0.15)' : current2 ? `${scenario.severityColor}15` : 'rgba(255,255,255,0.03)', border: `2px solid ${done ? '#10B981' : current2 ? scenario.severityColor : 'rgba(255,255,255,0.08)'}`, animation: current2 ? 'pulse-glow 2s infinite' : undefined, color: done ? '#10B981' : current2 ? scenario.severityColor : '#334155', fontSize: 13 }}>
                          {done ? '✓' : current2 ? '◎' : '○'}
                        </div>
                        <div style={{ fontSize: 10, color: done ? '#10B981' : current2 ? scenario.severityColor : '#334155', fontFamily: 'JetBrains Mono, monospace', fontWeight: current2 ? 700 : 400 }}>{step}</div>
                      </div>
                      {i < scenario.workflow.length - 1 && (
                        <div style={{ width: 24, height: 2, background: done ? '#10B981' : 'rgba(255,255,255,0.06)', borderRadius: 1, flexShrink: 0 }}>
                          {done && <div style={{ height: '100%', width: '100%', background: '#10B981', borderRadius: 1, animation: 'shimmer 1.5s linear infinite', backgroundSize: '200% auto' }} />}
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Strategic Responses */}
            <div className="glass cyber-border" style={{ borderRadius: 14, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#E2E8F0' }}>AI-Generated Strategic Responses</div>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, padding: '3px 8px', borderRadius: 4, background: 'rgba(16,185,129,0.12)', color: '#10B981' }}>READY TO EXECUTE</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {scenario.responses.map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', transition: 'all 0.2s', cursor: 'pointer' }} onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,217,255,0.04)')} onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: `${PRIORITY_COLORS[r.priority]}15`, border: `1px solid ${PRIORITY_COLORS[r.priority]}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700, color: PRIORITY_COLORS[r.priority], flexShrink: 0 }}>{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#E2E8F0', marginBottom: 3 }}>{r.action}</div>
                      <div style={{ display: 'flex', gap: 10 }}>
                        <span style={{ fontSize: 11, color: '#10B981' }}>📈 {r.impact}</span>
                        <span style={{ fontSize: 11, color: '#94A3B8' }}>ROI: <span style={{ color: '#10B981', fontWeight: 600 }}>{r.roi}</span></span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, padding: '3px 8px', borderRadius: 4, background: `${RISK_COLORS[r.risk]}15`, color: RISK_COLORS[r.risk], fontWeight: 700 }}>{r.risk} Risk</span>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, padding: '3px 8px', borderRadius: 4, background: `${PRIORITY_COLORS[r.priority]}15`, color: PRIORITY_COLORS[r.priority], fontWeight: 700 }}>{r.priority}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact Chart */}
            <div className="glass" style={{ borderRadius: 14, padding: 18 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#E2E8F0', marginBottom: 14 }}>Predicted Impact (Before vs After Strategy)</div>
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={scenario.impactData} barGap={8}>
                  <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0D1223', border: '1px solid rgba(0,217,255,0.15)', borderRadius: 8, color: '#E2E8F0', fontSize: 11 }} />
                  <Bar dataKey="before" fill="rgba(71,85,105,0.6)" radius={[4, 4, 0, 0]} name="Before" />
                  <Bar dataKey="after" fill={scenario.severityColor} radius={[4, 4, 0, 0]} opacity={0.8} name="After Strategy" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right panel: What-If + Simulation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* What-if Engine */}
            <div className="glass cyber-border" style={{ borderRadius: 16, padding: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#E2E8F0', marginBottom: 4 }}>What-If Simulator</div>
              <div style={{ fontSize: 11, color: '#475569', marginBottom: 16 }}>Adjust scenario and see AI predictions</div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: '#94A3B8' }}>Price reduction</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#00D9FF', fontWeight: 700 }}>{whatIf}%</span>
                </div>
                <input type="range" min="1" max="40" value={whatIf} onChange={e => setWhatIf(Number(e.target.value))} style={{ width: '100%', accentColor: '#00D9FF', background: 'transparent', cursor: 'pointer' }} />
              </div>

              <div style={{ fontSize: 11, color: '#475569', marginBottom: 10, fontFamily: 'JetBrains Mono, monospace' }}>SIMULATED OUTCOMES</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { label: 'Revenue Impact', value: `+${(whatIf * 0.8).toFixed(1)}%`, color: '#10B981' },
                  { label: 'Market Share', value: `+${(whatIf * 0.3).toFixed(1)}%`, color: '#00D9FF' },
                  { label: 'New Signups', value: `+${Math.round(whatIf * 240)}`, color: '#7C3AED' },
                  { label: 'Competitor Response', value: whatIf > 20 ? 'Price Match' : 'No Response', color: whatIf > 20 ? '#EF4444' : '#10B981' },
                ].map(s => (
                  <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.02)' }}>
                    <span style={{ fontSize: 11, color: '#64748B' }}>{s.label}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: s.color, fontWeight: 700 }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Forecast Chart */}
            <div className="glass" style={{ borderRadius: 16, padding: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#94A3B8', marginBottom: 12 }}>12-Month Forecast</div>
              <ResponsiveContainer width="100%" height={150}>
                <AreaChart data={simData}>
                  <defs>
                    <linearGradient id="baseline-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#475569" stopOpacity="0.3" />
                      <stop offset="95%" stopColor="#475569" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="action-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity="0.3" />
                      <stop offset="95%" stopColor="#10B981" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#475569', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0D1223', border: '1px solid rgba(0,217,255,0.15)', borderRadius: 8, color: '#E2E8F0', fontSize: 10 }} />
                  <Area type="monotone" dataKey="baseline" fill="url(#baseline-grad)" stroke="#475569" strokeWidth={1.5} name="Baseline" />
                  <Area type="monotone" dataKey="withAction" fill="url(#action-grad)" stroke="#10B981" strokeWidth={2} name="With Action" />
                  <Line type="monotone" dataKey="competitor" stroke="#EF4444" strokeWidth={1} strokeDasharray="4 4" dot={false} name="Competitor" />
                </AreaChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', gap: 14, marginTop: 8, flexWrap: 'wrap' }}>
                {[{ c: '#475569', l: 'Baseline' }, { c: '#10B981', l: 'With Action' }, { c: '#EF4444', l: 'Competitor' }].map(i => (
                  <div key={i.l} style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                    <div style={{ width: 12, height: 2, background: i.c }} />
                    <span style={{ fontSize: 10, color: '#64748B' }}>{i.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
