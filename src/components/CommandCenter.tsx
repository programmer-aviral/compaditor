import React, { useEffect, useRef, useState } from 'react';

// ─── Ticker ────────────────────────────────────────────────────────
const TICKER_ITEMS = [
  { label: 'SALESFORCE', value: '-27%', color: '#EF4444' },
  { label: 'OPENAI ENTERPRISE', value: '+15%', color: '#10B981' },
  { label: 'HUBSPOT CRM', value: '0%', color: '#94A3B8' },
  { label: 'ANTHROPIC CLAUDE', value: '+200%', color: '#10B981' },
  { label: 'GONG REVENUE AI', value: '-10%', color: '#EF4444' },
  { label: 'NOTION AI', value: '+5%', color: '#10B981' },
  { label: 'COMPETITIVE INDEX', value: '87.4', color: '#00D9FF' },
  { label: 'MARKET SENTIMENT', value: '72% POSITIVE', color: '#10B981' },
  { label: 'THREAT LEVEL', value: 'HIGH', color: '#F59E0B' },
];

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div style={{ background: 'rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(0,217,255,0.1)', padding: '6px 0', overflow: 'hidden', position: 'relative' }}>
      <div style={{ display: 'flex', gap: 48, animation: 'ticker 30s linear infinite', whiteSpace: 'nowrap', width: 'max-content' }}>
        {items.map((t, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#475569', letterSpacing: '0.1em' }}>{t.label}</span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: t.color, fontWeight: 600 }}>{t.value}</span>
            <span style={{ color: '#1E293B' }}>|</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Live Particle Canvas ──────────────────────────────────────────
function MiniParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const W = canvas.width, H = canvas.height;
    const particles: any[] = [];
    const colors = ['#00D9FF', '#7C3AED', '#10B981'];
    for (let i = 0; i < 50; i++) {
      particles.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, size: Math.random() * 1.5 + 0.5, color: colors[Math.floor(Math.random() * 3)], opacity: Math.random() * 0.4 + 0.1 });
    }
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) { ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.strokeStyle = `rgba(0,217,255,${0.06 * (1 - d / 100)})`; ctx.lineWidth = 0.5; ctx.stroke(); }
        }
      }
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, '0'); ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: 16 }} />;
}

// ─── Agent Network SVG ──────────────────────────────────────────────
const AGENTS_NET = [
  { id: 'monitor', label: 'MONITORING', x: 50, y: 18, color: '#00D9FF' },
  { id: 'social', label: 'SOCIAL', x: 85, y: 45, color: '#7C3AED' },
  { id: 'sentiment', label: 'SENTIMENT', x: 72, y: 80, color: '#10B981' },
  { id: 'strategy', label: 'STRATEGY', x: 28, y: 80, color: '#F59E0B' },
  { id: 'executive', label: 'EXECUTIVE', x: 15, y: 45, color: '#EC4899' },
];

const CONNECTIONS = [
  ['monitor','social'], ['social','sentiment'], ['sentiment','strategy'],
  ['strategy','executive'], ['executive','monitor'], ['monitor','strategy'], ['social','strategy'],
];

function AgentNetworkSVG() {
  const get = (id: string) => AGENTS_NET.find(a => a.id === id)!;
  return (
    <div style={{ position: 'relative', width: '100%', height: 220 }}>
      <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          {AGENTS_NET.map(a => (
            <radialGradient key={a.id} id={`ng-${a.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={a.color} stopOpacity="0.4" />
              <stop offset="100%" stopColor={a.color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>
        {CONNECTIONS.map(([a, b], i) => {
          const ag = get(a), bg = get(b);
          return (
            <g key={i}>
              <line x1={ag.x} y1={ag.y} x2={bg.x} y2={bg.y} stroke={`${ag.color}20`} strokeWidth="0.6" />
              <line x1={ag.x} y1={ag.y} x2={bg.x} y2={bg.y} stroke={ag.color} strokeWidth="0.8"
                strokeDasharray="5 5" strokeLinecap="round" opacity="0.6">
                <animate attributeName="stroke-dashoffset" from="20" to="0" dur={`${2 + i * 0.25}s`} repeatCount="indefinite" />
              </line>
            </g>
          );
        })}
        {AGENTS_NET.map(a => (
          <g key={a.id}>
            <circle cx={a.x} cy={a.y} r="7" fill={`url(#ng-${a.id})`}>
              <animate attributeName="r" values="5;12;5" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0;0.5" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <circle cx={a.x} cy={a.y} r="4" fill={a.color} opacity="0.9">
              <animate attributeName="r" values="3.5;4.5;3.5" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx={a.x} cy={a.y} r="6" fill="none" stroke={a.color} strokeWidth="0.6" opacity="0.4" />
            <text x={a.x} y={a.y + 11} textAnchor="middle" fontSize="3.5" fill={a.color} fontFamily="JetBrains Mono" fontWeight="600">{a.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ─── KPI Cards Data ─────────────────────────────────────────────────
const STATS = [
  { label: 'Active Agents', value: '5/5', sub: 'All operational', color: '#00D9FF', icon: '◈', trend: '+100%' },
  { label: 'Competitor Alerts', value: '23', sub: '3 critical', color: '#EF4444', icon: '⚠', trend: '+8' },
  { label: 'Market Signals', value: '847', sub: 'Data sources', color: '#F59E0B', icon: '◎', trend: '+12' },
  { label: 'Opportunities', value: '17', sub: '+4 this week', color: '#10B981', icon: '◆', trend: '+4' },
  { label: 'AI Confidence', value: '94.7%', sub: 'Model accuracy', color: '#7C3AED', icon: '◗', trend: '+2.1%' },
  { label: 'Revenue Impact', value: '+$2.4M', sub: 'Projected Q4', color: '#EC4899', icon: '▲', trend: '+18%' },
];

// ─── Activity Feed ──────────────────────────────────────────────────
const ACTIVITY = [
  { time: '09:47', agent: 'MONITORING_AGENT', action: 'Salesforce pricing change detected — $75→$55/mo (-27%)', color: '#EF4444', severity: 'CRITICAL' },
  { time: '09:42', agent: 'SOCIAL_AGENT', action: 'Viral thread about OpenAI outage — 18.3K engagements', color: '#F59E0B', severity: 'HIGH' },
  { time: '09:38', agent: 'SENTIMENT_AGENT', action: 'Brand sentiment spike to 88% positive mentions', color: '#10B981', severity: 'INFO' },
  { time: '09:31', agent: 'STRATEGY_AGENT', action: 'Generated 4 counter-strategies for competitor launch', color: '#00D9FF', severity: 'ACTION' },
  { time: '09:22', agent: 'EXECUTIVE_AGENT', action: 'Weekly board report compiled — 94.7% confidence', color: '#7C3AED', severity: 'INFO' },
  { time: '09:15', agent: 'MONITORING_AGENT', action: 'Anthropic published new enterprise pricing page', color: '#EF4444', severity: 'HIGH' },
  { time: '09:08', agent: 'TREND_AGENT', action: 'AI CRM market expected to reach $28B by 2027', color: '#F59E0B', severity: 'INSIGHT' },
];

function AnimatedCounter({ value, duration = 1500 }: { value: string; duration?: number }) {
  const [display, setDisplay] = useState('0');
  useEffect(() => {
    const num = parseFloat(value.replace(/[^0-9.]/g, ''));
    if (isNaN(num)) { setDisplay(value); return; }
    const prefix = value.match(/^[^0-9]*/)?.[0] || '';
    const suffix = value.match(/[^0-9.]+$/)?.[0] || '';
    let start = 0;
    const step = num / (duration / 16);
    const id = setInterval(() => {
      start = Math.min(start + step, num);
      setDisplay(prefix + (Number.isInteger(num) ? Math.round(start) : start.toFixed(1)) + suffix);
      if (start >= num) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [value]);
  return <>{display}</>;
}

export function CommandCenter() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#04040D', position: 'relative', overflow: 'hidden' }}>
      {/* Top aurora */}
      <div style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 900, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,217,255,0.06) 0%, rgba(124,58,237,0.04) 50%, transparent 70%)', pointerEvents: 'none' }} />

      {/* Ticker */}
      <Ticker />

      <div style={{ padding: '32px 32px 32px', position: 'relative', zIndex: 1 }}>
        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 20, background: 'rgba(0,217,255,0.06)', border: '1px solid rgba(0,217,255,0.2)', marginBottom: 20 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 10px #10B981', animation: 'pulse-glow 2s infinite' }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#10B981', letterSpacing: '0.12em' }}>AI SYSTEMS FULLY OPERATIONAL — 5/5 AGENTS ACTIVE</span>
          </div>
          <h1 style={{
            fontSize: 52, fontWeight: 900, lineHeight: 1.15, marginBottom: 16,
            background: 'linear-gradient(135deg, #fff 0%, #00D9FF 40%, #7C3AED 80%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            Your Autonomous AI<br />Strategy Team
          </h1>
          <p style={{ fontSize: 17, color: '#64748B', maxWidth: 580, margin: '0 auto', lineHeight: 1.7 }}>
            Monitor competitors · Predict market shifts · Generate winning strategies · Operate 24/7 autonomously
          </p>
        </div>

        {/* KPI Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14, marginBottom: 24 }}>
          {STATS.map((s, i) => (
            <div key={s.label} className="glass cyber-border kpi-card" style={{
              borderRadius: 14, padding: '18px 16px',
              animation: `fade-in-up 0.5s ease ${i * 0.07}s forwards`, opacity: 0,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${s.color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, color: s.color }}>
                  {s.icon}
                </div>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#10B981', background: 'rgba(16,185,129,0.1)', padding: '2px 6px', borderRadius: 4 }}>{s.trend}</span>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 24, fontWeight: 700, color: s.color, lineHeight: 1, textShadow: `0 0 20px ${s.color}60` }}>
                <AnimatedCounter value={s.value} />
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#E2E8F0', marginTop: 4 }}>{s.label}</div>
              <div style={{ fontSize: 10.5, color: '#475569', marginTop: 2 }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.2fr 0.9fr', gap: 16 }}>
          {/* Agent Network */}
          <div className="glass cyber-border" style={{ borderRadius: 16, padding: 20, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: 16, overflow: 'hidden' }}>
              <MiniParticleCanvas />
            </div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: '#E2E8F0' }}>Agent Neural Network</div>
                  <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>Live agent communication topology</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 20, background: 'rgba(0,217,255,0.08)', border: '1px solid rgba(0,217,255,0.15)' }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#00D9FF', animation: 'pulse-glow 1.5s infinite' }} />
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#00D9FF' }}>LIVE</span>
                </div>
              </div>
              <AgentNetworkSVG />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 12px', marginTop: 8 }}>
                {AGENTS_NET.map(a => (
                  <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: a.color, boxShadow: `0 0 6px ${a.color}` }} />
                    <span style={{ fontSize: 10, color: '#64748B' }}>{a.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Activity Stream */}
          <div className="glass cyber-border" style={{ borderRadius: 16, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#E2E8F0' }}>Live Intelligence Stream</div>
                <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>Real-time agent activity feed</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ fontSize: 14, color: '#F59E0B' }}>⚡</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#F59E0B' }}>STREAMING</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 300, overflowY: 'auto' }}>
              {ACTIVITY.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 10, padding: '10px 12px', borderRadius: 10,
                  background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)',
                  animation: `slide-in-right 0.4s ease ${i * 0.06}s forwards`, opacity: 0,
                }}>
                  <div style={{ flexShrink: 0, width: 3, borderRadius: 2, background: item.color, alignSelf: 'stretch' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: item.color, fontWeight: 700 }}>{item.agent}</span>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#334155' }}>{item.time}</span>
                      <span style={{ fontSize: 9, padding: '1px 5px', borderRadius: 3, background: `${item.color}18`, color: item.color, fontFamily: 'JetBrains Mono, monospace' }}>{item.severity}</span>
                    </div>
                    <div style={{ fontSize: 11.5, color: '#94A3B8', lineHeight: 1.5 }}>{item.action}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* AI Confidence Gauge */}
            <div className="glass cyber-border" style={{ borderRadius: 16, padding: 20, flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 16 }}>AI Confidence Score</div>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                <svg width="120" height="70" viewBox="0 0 120 70">
                  <defs>
                    <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#EF4444" />
                      <stop offset="50%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                  </defs>
                  <path d="M 10 65 A 50 50 0 0 1 110 65" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" strokeLinecap="round" />
                  <path d="M 10 65 A 50 50 0 0 1 110 65" fill="none" stroke="url(#gaugeGrad)" strokeWidth="8" strokeLinecap="round" strokeDasharray="157" strokeDashoffset="12" />
                  <text x="60" y="58" textAnchor="middle" fontSize="18" fontWeight="700" fontFamily="JetBrains Mono" fill="#00D9FF">94.7</text>
                  <text x="60" y="68" textAnchor="middle" fontSize="7" fontFamily="JetBrains Mono" fill="#475569">% ACCURATE</text>
                </svg>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                {[{ l: 'Predictions', v: '1,247' }, { l: 'Correct', v: '1,182' }].map(item => (
                  <div key={item.l} style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700, color: '#00D9FF' }}>{item.v}</div>
                    <div style={{ fontSize: 10, color: '#475569' }}>{item.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Status */}
            <div className="glass" style={{ borderRadius: 16, padding: 16 }}>
              <div style={{ fontSize: 11.5, fontWeight: 600, color: '#94A3B8', marginBottom: 12 }}>System Status</div>
              {[
                { label: 'Intelligence Network', pct: 100, color: '#10B981' },
                { label: 'Simulation Engine', pct: 97, color: '#00D9FF' },
                { label: 'Strategy Core', pct: 94, color: '#7C3AED' },
              ].map(s => (
                <div key={s.label} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 10.5, color: '#64748B' }}>{s.label}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: s.color }}>{s.pct}%</span>
                  </div>
                  <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2 }}>
                    <div style={{ height: '100%', width: `${s.pct}%`, background: s.color, borderRadius: 2, boxShadow: `0 0 8px ${s.color}60` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
