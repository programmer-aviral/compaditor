import React, { useEffect, useRef, useState } from 'react';

function RadarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pings, setPings] = useState<{ angle: number; dist: number; label: string; color: string; time: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2;
    const maxR = Math.min(W, H) * 0.44;
    let angle = 0;
    let raf: number;
    let frame = 0;

    const radarPings = [
      { angle: 0.8, dist: 0.6, label: 'Salesforce Price Cut', color: '#EF4444' },
      { angle: 1.8, dist: 0.45, label: 'OpenAI Enterprise', color: '#EC4899' },
      { angle: 2.9, dist: 0.75, label: 'HubSpot Feature', color: '#F59E0B' },
      { angle: 4.2, dist: 0.55, label: 'Market Shift', color: '#00D9FF' },
      { angle: 5.1, dist: 0.35, label: 'Sentiment Change', color: '#10B981' },
      { angle: 0.3, dist: 0.82, label: 'Anthropic Launch', color: '#7C3AED' },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      frame++;

      // Background dark circle
      const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
      bgGrad.addColorStop(0, 'rgba(0,40,60,0.5)');
      bgGrad.addColorStop(0.7, 'rgba(0,20,30,0.4)');
      bgGrad.addColorStop(1, 'rgba(0,0,0,0.2)');
      ctx.beginPath(); ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
      ctx.fillStyle = bgGrad; ctx.fill();
      ctx.strokeStyle = 'rgba(0,217,255,0.2)'; ctx.lineWidth = 1; ctx.stroke();

      // Concentric rings
      for (let r = 1; r <= 4; r++) {
        ctx.beginPath(); ctx.arc(cx, cy, maxR * r / 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,217,255,${0.08 + r * 0.02})`; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = `rgba(0,217,255,0.3)`;
        ctx.font = '9px JetBrains Mono, monospace';
        ctx.fillText(`${r * 25}km`, cx + maxR * r / 4 + 4, cy + 3);
      }

      // Grid lines (8 directions)
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI * 2) / 8;
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
        ctx.strokeStyle = 'rgba(0,217,255,0.06)'; ctx.lineWidth = 1; ctx.stroke();
      }

      // Sweep gradient
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      // Draw sweep arc
      const sweepAngle = 0.7;
      for (let i = 0; i < 20; i++) {
        const a = -sweepAngle + (sweepAngle * i / 20);
        const alpha = (i / 20) * 0.35;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, maxR, a, a + sweepAngle / 20);
        ctx.closePath();
        ctx.fillStyle = `rgba(0,217,255,${alpha})`;
        ctx.fill();
      }
      // Sweep line
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(maxR, 0);
      ctx.strokeStyle = 'rgba(0,217,255,0.8)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();

      // Ping points
      radarPings.forEach((ping, i) => {
        const px = cx + Math.cos(ping.angle) * maxR * ping.dist;
        const py = cy + Math.sin(ping.angle) * maxR * ping.dist;
        const swept = ((angle % (Math.PI * 2)) > ping.angle % (Math.PI * 2)) &&
          ((angle % (Math.PI * 2)) - (ping.angle % (Math.PI * 2))) < 0.8;
        const pulseR = 6 + Math.sin(frame * 0.08 + i) * 3;

        // Ping glow
        const pingGlow = ctx.createRadialGradient(px, py, 0, px, py, 25);
        pingGlow.addColorStop(0, `${ping.color}60`);
        pingGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = pingGlow; ctx.beginPath(); ctx.arc(px, py, 25, 0, Math.PI * 2); ctx.fill();

        // Pulse rings
        if (swept) {
          for (let r = 1; r <= 3; r++) {
            ctx.beginPath(); ctx.arc(px, py, pulseR * r * 0.6, 0, Math.PI * 2);
            ctx.strokeStyle = `${ping.color}${Math.floor((0.5 - r * 0.1) * 255).toString(16).padStart(2, '0')}`;
            ctx.lineWidth = 1; ctx.stroke();
          }
        }

        // Center dot
        ctx.beginPath(); ctx.arc(px, py, swept ? 5 : 3, 0, Math.PI * 2);
        ctx.fillStyle = ping.color; ctx.fill();

        // Label
        ctx.fillStyle = `${ping.color}CC`;
        ctx.font = swept ? 'bold 10px JetBrains Mono, monospace' : '9px JetBrains Mono, monospace';
        ctx.fillText(ping.label, px + 8, py - 4);
      });

      // Center crosshair
      ctx.strokeStyle = 'rgba(0,217,255,0.3)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx - 10, cy); ctx.lineTo(cx + 10, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 10); ctx.lineTo(cx, cy + 10); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.strokeStyle = '#00D9FF'; ctx.lineWidth = 1.5; ctx.stroke();

      // Compass labels
      const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
      dirs.forEach((d, i) => {
        const a = (i * Math.PI * 2) / 8 - Math.PI / 2;
        const r = maxR + 16;
        ctx.fillStyle = 'rgba(0,217,255,0.5)';
        ctx.font = '9px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(d, cx + Math.cos(a) * r, cy + Math.sin(a) * r + 4);
      });

      angle += 0.012;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />;
}

const MARKET_EVENTS = [
  { time: '09:47', type: 'PRICE', msg: 'Salesforce cuts pricing by 27% — immediate threat', color: '#EF4444', severity: 'CRITICAL' },
  { time: '09:42', type: 'SOCIAL', msg: 'OpenAI trending #1 on tech Twitter', color: '#EC4899', severity: 'HIGH' },
  { time: '09:38', type: 'SENTIMENT', msg: 'Industry sentiment shifting to "AI-first CRM"', color: '#F59E0B', severity: 'MEDIUM' },
  { time: '09:31', type: 'TREND', msg: 'AI CRM market to hit $28B by 2027 — analyst report', color: '#00D9FF', severity: 'INSIGHT' },
  { time: '09:22', type: 'REGULATORY', msg: 'EU AI Act impacts enterprise AI procurement', color: '#7C3AED', severity: 'WATCH' },
  { time: '09:15', type: 'CUSTOMER', msg: 'Competitor churn spike detected — opportunity', color: '#10B981', severity: 'OPPORTUNITY' },
];

export function MarketIntelligence() {
  return (
    <div style={{ minHeight: '100vh', background: '#04040D', padding: 28 }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 800, height: 300, background: 'radial-gradient(ellipse, rgba(245,158,11,0.05), transparent)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: '#F59E0B' }}>◎</div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#E2E8F0' }}>Market Intelligence Radar</h1>
              <p style={{ fontSize: 12.5, color: '#475569' }}>Military-grade market scanning · 184 countries · Real-time threat detection</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            {[{ label: 'Threats Detected', value: '6', color: '#EF4444' }, { label: 'Opportunities', value: '3', color: '#10B981' }, { label: 'Signals', value: '847', color: '#00D9FF' }].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 10, color: '#475569' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 16, alignItems: 'start' }}>
          {/* Radar */}
          <div className="glass cyber-border" style={{ borderRadius: 16, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00D9FF', animation: 'pulse-glow 1.5s infinite' }} />
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#00D9FF', letterSpacing: '0.12em' }}>MARKET RADAR — ACTIVE SCAN</span>
              <div style={{ marginLeft: 'auto', padding: '4px 10px', borderRadius: 4, background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)' }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: '#EF4444' }}>THREAT LEVEL: HIGH</span>
              </div>
            </div>
            <div style={{ height: 420 }}>
              <RadarCanvas />
            </div>
          </div>

          {/* Event Feed */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="glass" style={{ borderRadius: 16, padding: 16 }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, color: '#64748B', letterSpacing: '0.1em', marginBottom: 14 }}>RADAR PINGS — LIVE</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {MARKET_EVENTS.map((ev, i) => (
                  <div key={i} style={{ padding: '10px 12px', borderRadius: 10, background: `${ev.color}08`, border: `1px solid ${ev.color}20`, animation: `slide-in-right 0.4s ease ${i * 0.07}s forwards`, opacity: 0 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#334155' }}>{ev.time}</span>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, padding: '2px 6px', borderRadius: 3, background: `${ev.color}18`, color: ev.color, fontWeight: 700 }}>{ev.type}</span>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8.5, color: ev.color, marginLeft: 'auto' }}>{ev.severity}</span>
                    </div>
                    <div style={{ fontSize: 11.5, color: '#94A3B8' }}>{ev.msg}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Market Digital Twin mini */}
            <div className="glass cyber-border" style={{ borderRadius: 16, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#E2E8F0', marginBottom: 14 }}>Market Digital Twin</div>
              <div style={{ position: 'relative', height: 180, background: 'rgba(0,0,0,0.3)', borderRadius: 10, overflow: 'hidden' }}>
                <svg style={{ width: '100%', height: '100%', position: 'absolute' }}>
                  <defs>
                    <radialGradient id="us-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="rgba(0,217,255,0.4)" /><stop offset="100%" stopColor="transparent" /></radialGradient>
                  </defs>
                  {/* Grid */}
                  {[0.25, 0.5, 0.75].map(t => (
                    <React.Fragment key={t}>
                      <line x1="0" y1={`${t * 100}%`} x2="100%" y2={`${t * 100}%`} stroke="rgba(0,217,255,0.04)" strokeWidth="1" />
                      <line x1={`${t * 100}%`} y1="0" x2={`${t * 100}%`} y2="100%" stroke="rgba(0,217,255,0.04)" strokeWidth="1" />
                    </React.Fragment>
                  ))}
                  {/* Entities */}
                  {[
                    { name: 'SF', x: 75, y: 20, r: 24, color: '#00A1E0' },
                    { name: 'OAI', x: 85, y: 32, r: 16, color: '#10A37F' },
                    { name: 'HS', x: 55, y: 45, r: 16, color: '#FF7A59' },
                    { name: 'US', x: 65, y: 68, r: 14, color: '#00D9FF', special: true },
                    { name: 'AN', x: 80, y: 55, r: 10, color: '#CC785C' },
                  ].map(e => (
                    <g key={e.name}>
                      <circle cx={`${e.x}%`} cy={`${e.y}%`} r={e.r} fill={`${e.color}20`} stroke={e.color} strokeWidth={(e as any).special ? 2 : 1} strokeOpacity="0.6">
                        {(e as any).special && <animate attributeName="r" values={`${e.r};${e.r + 5};${e.r}`} dur="2s" repeatCount="indefinite" />}
                      </circle>
                      <text x={`${e.x}%`} y={`${e.y}%`} textAnchor="middle" dominantBaseline="central" fontSize="8" fontFamily="JetBrains Mono" fill={e.color} fontWeight="700">{e.name}</text>
                    </g>
                  ))}
                  {/* Connection lines */}
                  {[['US', 'SF'], ['US', 'HS'], ['SF', 'OAI']].map(([a, b], i) => {
                    const ps: Record<string, [number, number]> = { US: [65, 68], SF: [75, 20], HS: [55, 45], OAI: [85, 32] };
                    return <line key={i} x1={`${ps[a][0]}%`} y1={`${ps[a][1]}%`} x2={`${ps[b][0]}%`} y2={`${ps[b][1]}%`} stroke="rgba(0,217,255,0.15)" strokeWidth="1" strokeDasharray="4 4"><animate attributeName="stroke-dashoffset" from="20" to="0" dur="2s" repeatCount="indefinite" /></line>;
                  })}
                </svg>
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 10, flexWrap: 'wrap' }}>
                {[{ n: 'YOU', c: '#00D9FF' }, { n: 'Salesforce', c: '#00A1E0' }, { n: 'OpenAI', c: '#10A37F' }, { n: 'HubSpot', c: '#FF7A59' }].map(i => (
                  <div key={i.n} style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: i.c }} />
                    <span style={{ fontSize: 10, color: '#64748B' }}>{i.n}</span>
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
