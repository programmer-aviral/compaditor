import React, { useEffect, useRef } from 'react';

export function LivingBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let W = window.innerWidth, H = window.innerHeight;
    canvas.width = W; canvas.height = H;

    const onResize = () => {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W; canvas.height = H;
    };
    const onMouse = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouse);

    // Particles
    const particles: any[] = [];
    const N = 120;
    for (let i = 0; i < N; i++) {
      particles.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 1.8 + 0.4,
        color: ['#00D9FF', '#7C3AED', '#10B981', '#EC4899'][Math.floor(Math.random() * 4)],
        opacity: Math.random() * 0.45 + 0.05,
        originalVx: 0, originalVy: 0,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.02,
      });
      particles[i].originalVx = particles[i].vx;
      particles[i].originalVy = particles[i].vy;
    }

    // Aurora orbs (smooth floating blobs)
    const orbs = [
      { x: W * 0.2, y: H * 0.2, r: 350, color: 'rgba(0,217,255,0.04)', vx: 0.1, vy: 0.06 },
      { x: W * 0.8, y: H * 0.6, r: 400, color: 'rgba(124,58,237,0.05)', vx: -0.08, vy: -0.05 },
      { x: W * 0.5, y: H * 0.8, r: 300, color: 'rgba(16,185,129,0.03)', vx: 0.05, vy: 0.09 },
    ];

    let frame = 0;
    let raf: number;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      frame++;

      // Aurora orbs
      orbs.forEach(orb => {
        orb.x += orb.vx; orb.y += orb.vy;
        if (orb.x < -orb.r || orb.x > W + orb.r) orb.vx *= -1;
        if (orb.y < -orb.r || orb.y > H + orb.r) orb.vy *= -1;
        const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        g.addColorStop(0, orb.color);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Grid overlay
      ctx.strokeStyle = 'rgba(0,217,255,0.025)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 50) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 50) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Update + draw particles
      particles.forEach(p => {
        // Mouse repulsion
        const dx = p.x - mouse.current.x;
        const dy = p.y - mouse.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          p.vx += (dx / dist) * 0.5;
          p.vy += (dy / dist) * 0.5;
        }
        // Return to original speed
        p.vx += (p.originalVx - p.vx) * 0.05;
        p.vy += (p.originalVy - p.vy) * 0.05;

        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) { p.x = 0; p.vx *= -1; }
        if (p.x > W) { p.x = W; p.vx *= -1; }
        if (p.y < 0) { p.y = 0; p.vy *= -1; }
        if (p.y > H) { p.y = H; p.vy *= -1; }

        p.pulse += p.pulseSpeed;
        const size = p.size * (0.8 + 0.4 * Math.sin(p.pulse));
        const opacity = p.opacity * (0.7 + 0.5 * Math.sin(p.pulse * 0.7));

        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(opacity * 255).toString(16).padStart(2, '0');
        ctx.fill();
      });

      // Neural connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            const alpha = 0.07 * (1 - d / 130);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,217,255,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
        // Mouse connections
        const mx = particles[i].x - mouse.current.x;
        const my = particles[i].y - mouse.current.y;
        const md = Math.sqrt(mx * mx + my * my);
        if (md < 180) {
          const alpha = 0.15 * (1 - md / 180);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.current.x, mouse.current.y);
          ctx.strokeStyle = `rgba(0,217,255,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // AI Pulse waves from center
      if (frame % 120 === 0) {
        // Trigger pulse - handled by CSS
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }} />
    </>
  );
}
