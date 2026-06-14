import React, { useEffect, useRef, useState } from 'react';

const BOOT_LOGS = [
  { delay: 200, text: '> Initializing COMPETITORMIND AI Core v4.2.1...', color: '#00D9FF' },
  { delay: 600, text: '> Loading Monitoring Agent...', color: '#10B981' },
  { delay: 900, text: '[OK] Monitoring Agent online — 847 data sources connected', color: '#10B981' },
  { delay: 1200, text: '> Loading Strategy Agent...', color: '#F59E0B' },
  { delay: 1500, text: '[OK] Strategy Agent online — Simulation engine ready', color: '#10B981' },
  { delay: 1800, text: '> Loading Social Intelligence Agent...', color: '#7C3AED' },
  { delay: 2100, text: '[OK] Social Agent online — 12 platforms monitored', color: '#10B981' },
  { delay: 2400, text: '> Loading Sentiment Analysis Agent...', color: '#EC4899' },
  { delay: 2700, text: '[OK] Sentiment Agent online — NLP pipeline active', color: '#10B981' },
  { delay: 3000, text: '> Loading Executive Command Agent...', color: '#00D9FF' },
  { delay: 3300, text: '[OK] Executive Agent online — Board reports ready', color: '#10B981' },
  { delay: 3600, text: '> Loading Global Intelligence Network...', color: '#00D9FF' },
  { delay: 3900, text: '[OK] 184 countries connected — Real-time feeds active', color: '#10B981' },
  { delay: 4200, text: '> Loading Market Simulation Engine...', color: '#F59E0B' },
  { delay: 4500, text: '[OK] Monte Carlo engine ready — 10,000 simulations/sec', color: '#10B981' },
  { delay: 4800, text: '> Loading Strategic Decision Core...', color: '#7C3AED' },
  { delay: 5100, text: '[OK] Decision Core online — 94.7% accuracy rate', color: '#10B981' },
  { delay: 5400, text: '> Establishing secure connections...', color: '#00D9FF' },
  { delay: 5700, text: '[SECURE] AES-256 encryption active', color: '#10B981' },
  { delay: 6000, text: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', color: '#334155' },
  { delay: 6200, text: '✓ ALL 5 AGENTS ONLINE ✓', color: '#10B981' },
  { delay: 6400, text: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', color: '#334155' },
];

function Screen1({ onDone }: { onDone: () => void }) {
  const [visibleLogs, setVisibleLogs] = useState<typeof BOOT_LOGS>([]);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    BOOT_LOGS.forEach((log) => {
      setTimeout(() => {
        setVisibleLogs(prev => [...prev, log]);
        setProgress(Math.min(100, Math.round((log.delay / 6500) * 100)));
      }, log.delay);
    });
    const timer = setTimeout(onDone, 7200);
    return () => clearTimeout(timer);
  }, [onDone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const W = canvas.width, H = canvas.height;
    const particles: any[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        color: ['#00D9FF', '#7C3AED', '#10B981'][Math.floor(Math.random() * 3)],
        opacity: Math.random() * 0.4 + 0.1,
      });
    }
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, '0');
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#04040D',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, overflow: 'hidden',
    }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      {/* Aurora orbs */}
      <div style={{ position: 'absolute', top: '10%', left: '20%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,217,255,0.08), transparent)', filter: 'blur(60px)', animation: 'aurora 12s ease-in-out infinite' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '20%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.1), transparent)', filter: 'blur(60px)', animation: 'aurora 15s ease-in-out infinite reverse' }} />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 700, padding: '0 32px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: 'linear-gradient(135deg, #00D9FF, #7C3AED)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 30px rgba(0,217,255,0.4)',
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#000" />
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 700, letterSpacing: '0.1em', color: '#00D9FF', lineHeight: 1 }}>COMPETITORMIND</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 600, letterSpacing: '0.2em', color: '#7C3AED', lineHeight: 1.4 }}>AI PLATFORM v4.2.1</div>
            </div>
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#475569', letterSpacing: '0.15em' }}>
            INITIALIZING COMPETITORMIND AI
          </div>
        </div>

        {/* Terminal */}
        <div style={{
          background: 'rgba(4, 8, 20, 0.9)', border: '1px solid rgba(0,217,255,0.2)',
          borderRadius: 12, padding: '24px 28px', fontFamily: 'JetBrains Mono, monospace',
          fontSize: 12, lineHeight: 1.8, maxHeight: 280, overflowY: 'auto',
          boxShadow: '0 0 40px rgba(0,217,255,0.08)',
        }}>
          <div style={{ color: '#334155', marginBottom: 12, fontSize: 10, letterSpacing: '0.1em' }}>
            ── SYSTEM BOOT LOG ──────────────────────────────────
          </div>
          {visibleLogs.map((log, i) => (
            <div key={i} style={{ color: log.color, opacity: 0.9, animation: 'fade-in-up 0.3s ease forwards' }}>
              {log.text}
            </div>
          ))}
          {visibleLogs.length > 0 && (
            <span style={{ color: '#00D9FF', animation: 'blink 0.8s step-end infinite' }}>▊</span>
          )}
        </div>

        {/* Progress bar */}
        <div style={{ marginTop: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#475569', letterSpacing: '0.1em' }}>SYSTEM INITIALIZATION</span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#00D9FF' }}>{progress}%</span>
          </div>
          <div style={{ height: 3, background: 'rgba(0,217,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${progress}%`,
              background: 'linear-gradient(90deg, #00D9FF, #7C3AED)',
              transition: 'width 0.3s ease',
              boxShadow: '0 0 12px rgba(0,217,255,0.6)',
              borderRadius: 2,
            }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Holographic Earth Screen
function Screen2({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const timer = setTimeout(onDone, 4000);
    return () => clearTimeout(timer);
  }, [onDone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let W = canvas.offsetWidth, H = canvas.offsetHeight;
    canvas.width = W; canvas.height = H;

    const cx = W / 2, cy = H / 2;
    let angle = 0;
    const connections: any[] = [];
    const cities = [
      { name: 'New York', lat: 40.7, lon: -74, color: '#00D9FF' },
      { name: 'London', lat: 51.5, lon: -0.1, color: '#7C3AED' },
      { name: 'Tokyo', lat: 35.7, lon: 139.7, color: '#10B981' },
      { name: 'Mumbai', lat: 19.1, lon: 72.9, color: '#F59E0B' },
      { name: 'Singapore', lat: 1.3, lon: 103.8, color: '#EC4899' },
      { name: 'Berlin', lat: 52.5, lon: 13.4, color: '#00D9FF' },
      { name: 'Sydney', lat: -33.9, lon: 151.2, color: '#7C3AED' },
      { name: 'São Paulo', lat: -23.5, lon: -46.6, color: '#10B981' },
    ];

    // Generate connections
    for (let i = 0; i < cities.length; i++) {
      for (let j = i + 1; j < cities.length; j++) {
        if (Math.random() > 0.5) {
          connections.push({ from: i, to: j, progress: Math.random(), speed: 0.003 + Math.random() * 0.004 });
        }
      }
    }

    const R = Math.min(W, H) * 0.28;

    function latLonTo3D(lat: number, lon: number, r: number) {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.cos(phi),
        z: r * Math.sin(phi) * Math.sin(theta),
      };
    }

    function projectWithRotation(x: number, y: number, z: number, ang: number) {
      const cosA = Math.cos(ang), sinA = Math.sin(ang);
      const rx = x * cosA - z * sinA;
      const rz = x * sinA + z * cosA;
      const scale = (R + rz) / (R * 2);
      return { px: cx + rx, py: cy + y, scale, visible: rz > -R * 0.3 };
    }

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Globe outline
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      const grad = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
      grad.addColorStop(0, 'rgba(0,217,255,0.06)');
      grad.addColorStop(0.5, 'rgba(0,217,255,0.03)');
      grad.addColorStop(1, 'rgba(0,217,255,0.01)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,217,255,0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Latitude/longitude grid
      for (let lat = -80; lat <= 80; lat += 20) {
        ctx.beginPath();
        let first = true;
        for (let lon = -180; lon <= 180; lon += 5) {
          const pt = latLonTo3D(lat, lon, R * 0.98);
          const { px, py, visible } = projectWithRotation(pt.x, pt.y, pt.z, angle);
          if (first || !visible) { ctx.moveTo(px, py); first = !visible; }
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = 'rgba(0,217,255,0.05)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 20) {
        ctx.beginPath();
        let first = true;
        for (let lat = -80; lat <= 80; lat += 5) {
          const pt = latLonTo3D(lat, lon, R * 0.98);
          const { px, py, visible } = projectWithRotation(pt.x, pt.y, pt.z, angle);
          if (first || !visible) { ctx.moveTo(px, py); first = !visible; }
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = 'rgba(0,217,255,0.04)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Connections between cities
      connections.forEach(conn => {
        conn.progress += conn.speed;
        if (conn.progress > 1) conn.progress = 0;
        const c1 = cities[conn.from];
        const c2 = cities[conn.to];
        const p1 = latLonTo3D(c1.lat, c1.lon, R);
        const p2 = latLonTo3D(c2.lat, c2.lon, R);
        const proj1 = projectWithRotation(p1.x, p1.y, p1.z, angle);
        const proj2 = projectWithRotation(p2.x, p2.y, p2.z, angle);
        if (!proj1.visible || !proj2.visible) return;
        // Arc
        ctx.beginPath();
        ctx.moveTo(proj1.px, proj1.py);
        const midX = (proj1.px + proj2.px) / 2;
        const midY = (proj1.py + proj2.py) / 2 - 40;
        ctx.quadraticCurveTo(midX, midY, proj2.px, proj2.py);
        ctx.strokeStyle = `${c1.color}25`;
        ctx.lineWidth = 1;
        ctx.stroke();
        // Traveling packet
        const t = conn.progress;
        const px2 = (1 - t) * (1 - t) * proj1.px + 2 * (1 - t) * t * midX + t * t * proj2.px;
        const py2 = (1 - t) * (1 - t) * proj1.py + 2 * (1 - t) * t * midY + t * t * proj2.py;
        const glowG = ctx.createRadialGradient(px2, py2, 0, px2, py2, 8);
        glowG.addColorStop(0, `${c1.color}CC`);
        glowG.addColorStop(1, 'transparent');
        ctx.beginPath(); ctx.arc(px2, py2, 8, 0, Math.PI * 2);
        ctx.fillStyle = glowG; ctx.fill();
        ctx.beginPath(); ctx.arc(px2, py2, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = c1.color; ctx.fill();
      });

      // City dots
      cities.forEach(city => {
        const pt = latLonTo3D(city.lat, city.lon, R);
        const { px, py, visible } = projectWithRotation(pt.x, pt.y, pt.z, angle);
        if (!visible) return;
        const pulse = (Math.sin(Date.now() * 0.002 + city.lat) + 1) * 0.5;
        // Pulse ring
        ctx.beginPath(); ctx.arc(px, py, 8 + pulse * 5, 0, Math.PI * 2);
        ctx.strokeStyle = `${city.color}${Math.floor((0.2 + pulse * 0.3) * 255).toString(16).padStart(2, '0')}`;
        ctx.lineWidth = 1; ctx.stroke();
        // Dot
        ctx.beginPath(); ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = city.color; ctx.fill();
        // Label
        ctx.fillStyle = `${city.color}CC`;
        ctx.font = '500 10px JetBrains Mono, monospace';
        ctx.fillText(city.name, px + 8, py - 4);
      });

      // Center glow
      const centerG = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.2);
      centerG.addColorStop(0, 'rgba(0,217,255,0.04)');
      centerG.addColorStop(0.7, 'rgba(124,58,237,0.03)');
      centerG.addColorStop(1, 'transparent');
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.2, 0, Math.PI * 2);
      ctx.fillStyle = centerG; ctx.fill();

      angle += 0.003;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#04040D', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: '0.2em', color: '#00D9FF', marginBottom: 8 }}>GLOBAL INTELLIGENCE NETWORK</div>
        <div style={{ fontSize: 28, fontWeight: 700, background: 'linear-gradient(135deg, #fff, #00D9FF, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Market Intelligence Connections
        </div>
      </div>
      <canvas ref={canvasRef} style={{ width: '100vw', height: '100vh' }} />
      <div style={{ position: 'absolute', bottom: '10%', display: 'flex', gap: 32, alignItems: 'center' }}>
        {[
          { name: 'India', color: '#F59E0B' }, { name: 'USA', color: '#00D9FF' },
          { name: 'Europe', color: '#7C3AED' }, { name: 'Asia', color: '#10B981' },
        ].map(r => (
          <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.color, boxShadow: `0 0 12px ${r.color}` }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: r.color }}>{r.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// All Agents Online Screen
function Screen3({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 300);
    const timer = setTimeout(onDone, 3500);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'radial-gradient(ellipse at center, rgba(0,217,255,0.08) 0%, rgba(4,4,13,1) 60%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, flexDirection: 'column', gap: 32,
    }}>
      {/* Animated ring */}
      <div style={{ position: 'relative', width: 200, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            position: 'absolute', borderRadius: '50%',
            border: `1px solid rgba(0,217,255,${0.4 - i * 0.1})`,
            width: 60 + i * 50, height: 60 + i * 50,
            animation: `ping-slow ${1.5 + i * 0.3}s cubic-bezier(0,0,0.2,1) infinite`,
            animationDelay: `${i * 0.3}s`,
          }} />
        ))}
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'linear-gradient(135deg, #00D9FF22, #7C3AED22)',
          border: '2px solid rgba(0,217,255,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 40px rgba(0,217,255,0.4)',
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#00D9FF" strokeWidth="2">
            <path d="M20 12V22H4V12" /><path d="M22 7H2v5h20V7z" />
            <path d="M12 22V7" /><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
            <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
          </svg>
        </div>
      </div>
      {show && (
        <div style={{ textAlign: 'center', animation: 'fade-in-up 0.8s ease forwards' }}>
          <div style={{ fontSize: 48, fontWeight: 900, letterSpacing: '0.05em', background: 'linear-gradient(135deg, #fff 0%, #00D9FF 50%, #7C3AED 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 16 }}>
            ALL AGENTS ONLINE
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, color: '#10B981', letterSpacing: '0.1em' }}>
            ✓ SYSTEM FULLY OPERATIONAL ✓
          </div>
          <div style={{ marginTop: 24, display: 'flex', gap: 16, justifyContent: 'center' }}>
            {['Monitoring', 'Strategy', 'Social', 'Sentiment', 'Executive'].map((a, i) => (
              <div key={a} style={{ display: 'flex', alignItems: 'center', gap: 6, animation: `fade-in-up 0.5s ease ${i * 0.1}s forwards`, opacity: 0 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }} />
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#64748B' }}>{a}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [screen, setScreen] = useState<1 | 2 | 3>(1);

  return (
    <>
      {screen === 1 && <Screen1 onDone={() => setScreen(2)} />}
      {screen === 2 && <Screen2 onDone={() => setScreen(3)} />}
      {screen === 3 && <Screen3 onDone={onComplete} />}
    </>
  );
}
