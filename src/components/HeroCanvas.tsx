import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  char: string;
  isBinary: boolean;
};

type Drop = {
  x: number;
  y: number;
  len: number;
  speed: number;
  hue: 'cyan' | 'blue';
};

const BINARY = ['0', '1'];

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let particles: Particle[] = [];
    let drops: Drop[] = [];
    let time = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = width * height;
      const count = Math.min(70, Math.max(24, Math.floor(area / 26000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 1.6 + 0.6,
        opacity: Math.random() * 0.5 + 0.2,
        char: BINARY[Math.floor(Math.random() * 2)],
        isBinary: Math.random() < 0.3,
      }));

      drops = Array.from({ length: 7 }, (_, i) => ({
        x: (width / 7) * i + 40 + Math.random() * 60,
        y: Math.random() * height,
        len: 90 + Math.random() * 110,
        speed: 1.4 + Math.random() * 2.2,
        hue: i % 3 === 0 ? 'blue' : 'cyan',
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const drawWaves = () => {
      const midY = height * 0.62;
      const drawSine = (
        amp: number,
        freq: number,
        speed: number,
        yOff: number,
        color: string,
        lineWidth: number,
        alpha: number
      ) => {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 3) {
          const y =
            midY + yOff + Math.sin(x * freq + time * speed) * amp * Math.sin(x * 0.0016 + time * 0.2);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.globalAlpha = alpha;
        ctx.stroke();
        ctx.globalAlpha = 1;
      };

      drawSine(height * 0.10, 0.011, 0.9, -30, 'rgba(34, 211, 238, 1)', 1.6, 0.45);
      drawSine(height * 0.08, 0.017, 1.3, 20, 'rgba(59, 130, 246, 1)', 1.2, 0.30);
      drawSine(height * 0.06, 0.026, 1.8, -10, 'rgba(103, 232, 249, 1)', 1.0, 0.20);
    };

    const drawDrops = () => {
      drops.forEach((d) => {
        const grad = ctx.createLinearGradient(d.x, d.y, d.x, d.y + d.len);
        const c = d.hue === 'cyan' ? '34, 211, 238' : '59, 130, 246';
        grad.addColorStop(0, `rgba(${c}, 0)`);
        grad.addColorStop(1, `rgba(${c}, 0.55)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x, d.y + d.len);
        ctx.stroke();

        d.y += d.speed;
        if (d.y - d.len > height) {
          d.y = -d.len;
          d.x = Math.random() * width;
        }
      });
    };

    const drawParticles = () => {
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        if (p.isBinary) {
          ctx.font = '12px "JetBrains Mono", monospace';
          ctx.fillStyle = `rgba(103, 232, 249, ${p.opacity * 0.55})`;
          ctx.fillText(p.char, p.x, p.y);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(148, 197, 253, ${p.opacity * 0.5})`;
          ctx.fill();
        }
      });
    };

    const drawNodes = () => {
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110) {
            ctx.strokeStyle = `rgba(34, 211, 238, ${0.09 * (1 - dist / 110)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);
      drawWaves();
      drawNodes();
      drawParticles();
      drawDrops();
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-canvas absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
