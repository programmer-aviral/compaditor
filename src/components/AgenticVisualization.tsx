import React, { useEffect, useRef, useState } from 'react';

const AGENTS = [
  { id: 'monitor', label: 'MONITORING', sub: 'Agent', color: '#00D9FF', x: 0.5, y: 0.15, tasks: 142, confidence: 98, status: 'ACTIVE' },
  { id: 'social', label: 'SOCIAL INTEL', sub: 'Agent', color: '#7C3AED', x: 0.82, y: 0.40, tasks: 89, confidence: 92, status: 'ACTIVE' },
  { id: 'sentiment', label: 'SENTIMENT', sub: 'Agent', color: '#10B981', x: 0.70, y: 0.78, tasks: 214, confidence: 96, status: 'ACTIVE' },
  { id: 'strategy', label: 'STRATEGY', sub: 'Agent', color: '#F59E0B', x: 0.30, y: 0.78, tasks: 47, confidence: 94, status: 'ACTIVE' },
  { id: 'executive', label: 'EXECUTIVE', sub: 'Agent', color: '#EC4899', x: 0.18, y: 0.40, tasks: 28, confidence: 97, status: 'ACTIVE' },
  { id: 'trend', label: 'TREND', sub: 'Agent', color: '#3B82F6', x: 0.50, y: 0.48, tasks: 318, confidence: 91, status: 'ACTIVE' },
];

const FLOWS = [
  ['monitor','social'], ['social','sentiment'], ['sentiment','strategy'],
  ['strategy','executive'], ['executive','monitor'], ['monitor','strategy'],
  ['social','strategy'], ['sentiment','executive'], ['monitor','trend'],
  ['trend','strategy'], ['trend','social'], ['sentiment','trend'],
];

type Packet = { id: number; fromIdx: number; toIdx: number; progress: number; speed: number; color: string; };

export function AgenticVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const packetsRef = useRef<Packet[]>([]);
  const [activeAgent, setActiveAgent] = useState<string | null>(null);
  const [hoveredAgent, setHoveredAgent] = useState<string | null>(null);
  let pkgId = 0;

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let W = canvas.offsetWidth, H = canvas.offsetHeight;
    canvas.width = W; canvas.height = H;

    const resize = () => { W = canvas.offsetWidth; H = canvas.offsetHeight; canvas.width = W; canvas.height = H; };
    window.addEventListener('resize', resize);

    const getPos = (a: typeof AGENTS[0]) => ({ x: a.x * W, y: a.y * H });

    let frame = 0;
    let raf: number;

    const addPacket = () => {
      const [from, to] = FLOWS[Math.floor(Math.random() * FLOWS.length)];
      const fromAgent = AGENTS.find(a => a.id === from)!;
      packetsRef.current.push({
        id: pkgId++,
        fromIdx: AGENTS.findIndex(a => a.id === from),
        toIdx: AGENTS.findIndex(a => a.id === to),
        progress: 0,
        speed: 0.006 + Math.random() * 0.006,
        color: fromAgent.color,
      });
    };

    const drawFrame = () => {
      const W2 = canvas.width, H2 = canvas.height;
      ctx.clearRect(0, 0, W2, H2);
      frame++;

      // Background hexagonal grid
      ctx.strokeStyle = 'rgba(0,217,255,0.03)';
      ctx.lineWidth = 1;
      const hexSize = 60;
      for (let row = -1; row < H2 / (hexSize * 0.75) + 2; row++) {
        for (let col = -1; col < W2 / (hexSize * Math.sqrt(3)) + 2; col++) {
          const x = col * hexSize * Math.sqrt(3) + (row % 2) * hexSize * Math.sqrt(3) * 0.5;
          const y = row * hexSize * 0.75;
          ctx.beginPath();
          for (let j = 0; j < 6; j++) {
            const angle = (j * 60 - 30) * Math.PI / 180;
            const px2 = x + hexSize * 0.5 * Math.cos(angle);
            const py2 = y + hexSize * 0.5 * Math.sin(angle);
            if (j === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
          }
          ctx.closePath(); ctx.stroke();
        }
      }

      // Connection lines
      AGENTS.forEach((ag, i) => {
        AGENTS.forEach((bg, j) => {
          if (i >= j) return;
          const a = getPos(ag), b = getPos(bg);
          const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          grad.addColorStop(0, `${ag.color}15`);
          grad.addColorStop(1, `${bg.color}15`);
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = grad; ctx.lineWidth = 1.2; ctx.stroke();
        });
      });

      // Spawn packets
      if (frame % 18 === 0) addPacket();

      // Draw + update packets
      packetsRef.current = packetsRef.current.filter(p => p.progress < 1);
      packetsRef.current.forEach(p => {
        p.progress += p.speed;
        const from = getPos(AGENTS[p.fromIdx]);
        const to = getPos(AGENTS[p.toIdx]);
        const t = p.progress;
        const x = from.x + (to.x - from.x) * t;
        const y = from.y + (to.y - from.y) * t;
        const alpha = Math.sin(t * Math.PI);

        // Trail
        for (let ti = 0; ti < 10; ti++) {
          const tp = Math.max(0, t - p.speed * ti * 2.5);
          const tx = from.x + (to.x - from.x) * tp;
          const ty = from.y + (to.y - from.y) * tp;
          ctx.beginPath(); ctx.arc(tx, ty, (2.5 - ti * 0.2) * alpha, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${Math.floor(alpha * (1 - ti / 10) * 200).toString(16).padStart(2, '0')}`;
          ctx.fill();
        }

        // Head
        ctx.beginPath(); ctx.arc(x, y, 4 * alpha, 0, Math.PI * 2);
        ctx.fillStyle = p.color; ctx.fill();

        // Glow
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 20);
        glow.addColorStop(0, `${p.color}60`);
        glow.addColorStop(1, 'transparent');
        ctx.beginPath(); ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fillStyle = glow; ctx.fill();
      });

      // Draw agent nodes
      AGENTS.forEach(agent => {
        const pos = getPos(agent);
        const isHovered = hoveredAgent === agent.id || activeAgent === agent.id;
        const R = isHovered ? 30 : 24;
        const t = frame * 0.02;

        // Outer pulse rings
        for (let r = 1; r <= 3; r++) {
          const pulseR = R + r * 14 + Math.sin(t + r) * 5;
          const pulseAlpha = Math.max(0, 0.2 - r * 0.06) * (0.5 + 0.5 * Math.sin(t * 1.5 + r));
          ctx.beginPath(); ctx.arc(pos.x, pos.y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = `${agent.color}${Math.floor(pulseAlpha * 255).toString(16).padStart(2, '0')}`;
          ctx.lineWidth = 1; ctx.stroke();
        }

        // Node background glow
        const nodeGlow = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, R * 1.5);
        nodeGlow.addColorStop(0, `${agent.color}20`);
        nodeGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = nodeGlow; ctx.beginPath(); ctx.arc(pos.x, pos.y, R * 1.5, 0, Math.PI * 2); ctx.fill();

        // Main circle
        const circleGrad = ctx.createRadialGradient(pos.x - R * 0.3, pos.y - R * 0.3, R * 0.1, pos.x, pos.y, R);
        circleGrad.addColorStop(0, isHovered ? `${agent.color}70` : `${agent.color}40`);
        circleGrad.addColorStop(0.6, `${agent.color}20`);
        circleGrad.addColorStop(1, `${agent.color}08`);
        ctx.beginPath(); ctx.arc(pos.x, pos.y, R, 0, Math.PI * 2);
        ctx.fillStyle = circleGrad; ctx.fill();
        ctx.strokeStyle = isHovered ? `${agent.color}CC` : `${agent.color}60`;
        ctx.lineWidth = isHovered ? 2 : 1.5; ctx.stroke();

        // Inner core
        ctx.beginPath(); ctx.arc(pos.x, pos.y, R * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = agent.color; ctx.fill();

        // Rotating ring
        ctx.save(); ctx.translate(pos.x, pos.y); ctx.rotate(frame * 0.02);
        ctx.beginPath(); ctx.arc(0, 0, R * 0.65, 0, Math.PI * 1.5);
        ctx.strokeStyle = `${agent.color}50`; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.restore();

        // Label
        ctx.fillStyle = `${agent.color}DD`;
        ctx.font = `600 11px JetBrains Mono, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(agent.label, pos.x, pos.y + R + 18);
        ctx.fillStyle = '#47556999';
        ctx.font = '9px JetBrains Mono, monospace';
        ctx.fillText(agent.sub, pos.x, pos.y + R + 30);

        // Confidence badge
        if (isHovered) {
          const bx = pos.x + R - 2, by = pos.y - R + 2;
          ctx.fillStyle = '#10B981';
          ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#000'; ctx.font = 'bold 7px JetBrains Mono, monospace'; ctx.textAlign = 'center';
          ctx.fillText(agent.confidence + '%', bx, by + 3);
        }
      });

      raf = requestAnimationFrame(drawFrame);
    };

    drawFrame();

    // Mouse hover detection
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left, my = e.clientY - rect.top;
      let found: string | null = null;
      AGENTS.forEach(ag => {
        const pos = { x: ag.x * W, y: ag.y * H };
        const d = Math.sqrt((mx - pos.x) ** 2 + (my - pos.y) ** 2);
        if (d < 35) found = ag.id;
      });
      setHoveredAgent(found);
    };
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left, my = e.clientY - rect.top;
      AGENTS.forEach(ag => {
        const pos = { x: ag.x * W, y: ag.y * H };
        const d = Math.sqrt((mx - pos.x) ** 2 + (my - pos.y) ** 2);
        if (d < 35) setActiveAgent(prev => prev === ag.id ? null : ag.id);
      });
    };
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('click', onClick);
    };
  }, [hoveredAgent, activeAgent]);

  const active = AGENTS.find(a => a.id === activeAgent);

  return (
    <div style={{ minHeight: '100vh', background: '#04040D', position: 'relative', padding: 28 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>⬡</div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: '#E2E8F0' }}>AI Agent Network</h1>
          </div>
          <p style={{ fontSize: 13, color: '#475569', marginLeft: 44 }}>Multi-agent neural network — real-time reasoning & data flow</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {AGENTS.map(a => (
            <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)', border: `1px solid ${a.color}25` }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: a.color, boxShadow: `0 0 8px ${a.color}`, animation: 'pulse-glow 2s infinite' }} />
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: a.color }}>{a.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main canvas */}
      <div style={{ position: 'relative', display: 'flex', gap: 16 }}>
        <div className="glass cyber-border" style={{ borderRadius: 16, flex: 1, overflow: 'hidden', cursor: 'crosshair' }}>
          <canvas ref={canvasRef} style={{ width: '100%', height: 520, display: 'block' }} />
        </div>

        {/* Agent Detail Panel */}
        <div style={{ width: 260, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {active ? (
            <div className="glass cyber-border" style={{ borderRadius: 16, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: `${active.color}20`, border: `2px solid ${active.color}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>◈</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: active.color }}>{active.label}</div>
                  <div style={{ fontSize: 10, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>Neural Agent</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { label: 'Status', value: 'ACTIVE', color: '#10B981' },
                  { label: 'Confidence', value: `${active.confidence}%`, color: '#00D9FF' },
                  { label: 'Tasks Done', value: active.tasks.toString(), color: active.color },
                  { label: 'Memory', value: '2.4 GB', color: '#94A3B8' },
                ].map(row => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.02)' }}>
                    <span style={{ fontSize: 11, color: '#64748B' }}>{row.label}</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: row.color, fontWeight: 600 }}>{row.value}</span>
                  </div>
                ))}
                {/* Activity bar */}
                <div style={{ marginTop: 4 }}>
                  <div style={{ fontSize: 10, color: '#475569', marginBottom: 6 }}>NEURAL ACTIVITY</div>
                  <div style={{ height: 3, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                    <div style={{ height: '100%', width: `${active.confidence}%`, background: `linear-gradient(90deg, ${active.color}, #7C3AED)`, borderRadius: 2, animation: 'shimmer 2s linear infinite', backgroundSize: '200% auto' }} />
                  </div>
                </div>
                {/* Reasoning log */}
                <div style={{ marginTop: 6 }}>
                  <div style={{ fontSize: 10, color: '#475569', marginBottom: 6, fontFamily: 'JetBrains Mono, monospace' }}>LATEST REASONING</div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, color: '#64748B', lineHeight: 1.8, background: 'rgba(0,0,0,0.3)', borderRadius: 8, padding: '10px', maxHeight: 100, overflowY: 'auto' }}>
                    <div style={{ color: active.color }}>{'>'} Scanning 847 sources...</div>
                    <div>{'>'} Analyzing patterns...</div>
                    <div>{'>'} Cross-referencing data...</div>
                    <div style={{ color: '#10B981' }}>{'>'} Output ready</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass" style={{ borderRadius: 16, padding: 20, textAlign: 'center' }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>⬡</div>
              <div style={{ fontSize: 12, color: '#475569' }}>Click on an agent node to see detailed information and reasoning logs</div>
            </div>
          )}

          {/* Live Messages */}
          <div className="glass" style={{ borderRadius: 16, padding: 16, flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', marginBottom: 12, fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em' }}>AGENT COMMS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { from: 'MONITOR', to: 'STRATEGY', msg: 'Price change detected', color: '#00D9FF' },
                { from: 'SOCIAL', to: 'SENTIMENT', msg: 'Viral thread analysis', color: '#7C3AED' },
                { from: 'SENTIMENT', to: 'EXECUTIVE', msg: 'Sentiment report ready', color: '#10B981' },
                { from: 'STRATEGY', to: 'EXECUTIVE', msg: 'Response plan drafted', color: '#F59E0B' },
              ].map((m, i) => (
                <div key={i} style={{ padding: '8px 10px', borderRadius: 8, background: `${m.color}08`, border: `1px solid ${m.color}18` }}>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center', marginBottom: 3 }}>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: m.color }}>{m.from}</span>
                    <span style={{ fontSize: 9, color: '#334155' }}>→</span>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#64748B' }}>{m.to}</span>
                  </div>
                  <div style={{ fontSize: 10.5, color: '#94A3B8' }}>{m.msg}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
