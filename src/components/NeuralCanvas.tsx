import { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  layer: number;
  pulseOffset: number;
}

const LABELS = ['LLM', 'RAG', 'Agents', 'LangGraph', 'MCP', 'Tools', 'FHIR', 'VectorDB'];

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -999, y: -999, active: false };

    const nodes: NodePoint[] = [];

    const buildNodes = () => {
      nodes.length = 0;
      const count = width < 420 ? 22 : 34;
      for (let i = 0; i < count; i++) {
        const layer = i % 3;
        const margin = 36;
        nodes.push({
          x: margin + Math.random() * Math.max(40, width - margin * 2),
          y: margin + Math.random() * Math.max(40, height - margin * 2),
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          radius: layer === 0 ? 3.2 : layer === 1 ? 2.4 : 1.9,
          layer,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    let tick = 0;
    const draw = () => {
      tick += 0.014;
      ctx.clearRect(0, 0, width, height);

      // Subtle concentric intelligence rings
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxR = Math.min(width, height) * 0.44;
      [0.42, 0.72, 1.0].forEach((scale, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * scale, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 1 ? 'rgba(139, 92, 246, 0.11)' : 'rgba(59, 130, 246, 0.09)';
        ctx.lineWidth = 1;
        ctx.setLineDash(idx === 2 ? [4, 8] : []);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Update positions
      if (!prefersReduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 24 || n.x > width - 24) n.vx *= -1;
          if (n.y < 24 || n.y > height - 24) n.vy *= -1;
        }
      }

      // Draw connections
      const linkDist = width < 420 ? 96 : 128;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.34;
            const gradient = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            gradient.addColorStop(0, `rgba(59, 130, 246, ${alpha})`);
            gradient.addColorStop(1, `rgba(139, 92, 246, ${alpha * 0.9})`);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Subtle traveling signal pulse on selected edges
            if (!prefersReduced && (i + j) % 9 === 0 && dist > 48) {
              const t = (tick * 0.65 + (i * 0.37) % 1) % 1;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              ctx.beginPath();
              ctx.arc(px, py, 1.5, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(34, 211, 238, ${alpha * 2.2})`;
              ctx.fill();
            }
          }
        }
      }

      // Pointer attraction lines
      if (pointer.active) {
        for (const n of nodes) {
          const dist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.45;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes + occasional technical labels
      ctx.font = '500 10px "JetBrains Mono", monospace';
      nodes.forEach((n, idx) => {
        const pulse = prefersReduced ? 1 : 0.85 + Math.sin(tick * 2 + n.pulseOffset) * 0.25;
        const glowColor =
          n.layer === 0
            ? 'rgba(59, 130, 246, 0.28)'
            : n.layer === 1
            ? 'rgba(139, 92, 246, 0.28)'
            : 'rgba(34, 211, 238, 0.24)';
        const coreColor =
          n.layer === 0 ? '#60A5FA' : n.layer === 1 ? '#A78BFA' : '#22D3EE';

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 3.1 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = glowColor;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = coreColor;
        ctx.fill();

        if (idx < LABELS.length) {
          ctx.fillStyle = 'rgba(203, 213, 225, 0.72)';
          ctx.fillText(LABELS[idx], n.x + 8, n.y + 3);
        }
      });

      if (!prefersReduced) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      className="relative w-full h-[340px] sm:h-[420px] lg:h-[480px] rounded-2xl glass-panel overflow-hidden border border-slate-700/40 shadow-glass"
      aria-label="Interactive animated neural network and agentic architecture visualization"
      role="img"
    >
      {/* Corner HUD details */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 border-b border-slate-700/30 bg-obsidian/40 z-10">
        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-secondary">
          <span className="h-2 w-2 rounded-full bg-cyan animate-pulse" />
          <span>neural_graph.runtime</span>
        </div>
        <span className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
          RAG · Agents · MCP
        </span>
      </div>

      {/* Subtle inner radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(59,130,246,0.14), rgba(139,92,246,0.06) 45%, transparent 72%)',
        }}
      />

      <canvas ref={canvasRef} className="block w-full h-full cursor-crosshair" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-2.5 border-t border-slate-700/30 bg-obsidian/45 z-10 font-mono text-[10px] text-ink-muted">
        <span>Move cursor to inspect connections</span>
        <span className="text-electric-bright/90">active_nodes: dynamic</span>
      </div>
    </div>
  );
}
