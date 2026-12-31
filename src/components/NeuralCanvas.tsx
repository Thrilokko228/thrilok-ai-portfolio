import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface CoreNodeDef {
  id: string;
  label: string;
  role: string;
  layer: 0 | 1 | 2;
  /** Normalized coordinates (0..1) inside canvas */
  nx: number;
  ny: number;
}

const CORE_NODES: CoreNodeDef[] = [
  { id: 'llm', label: 'LLM', role: 'Grounded reasoning & generation', layer: 0, nx: 0.5, ny: 0.44 },
  { id: 'rag', label: 'RAG', role: 'Context retrieval & citation grounding', layer: 2, nx: 0.24, ny: 0.32 },
  { id: 'vectordb', label: 'VectorDB', role: 'FAISS / ChromaDB · semantic top-k search', layer: 1, nx: 0.22, ny: 0.66 },
  { id: 'embed', label: 'Embeddings', role: 'Dense vector chunk encoding', layer: 2, nx: 0.46, ny: 0.77 },
  { id: 'langgraph', label: 'LangGraph', role: 'Stateful multi-step orchestration', layer: 1, nx: 0.76, ny: 0.31 },
  { id: 'mcp', label: 'MCP', role: 'Standardized tool protocol layer', layer: 2, nx: 0.79, ny: 0.64 },
  { id: 'fhir', label: 'HL7 FHIR', role: 'Healthcare interoperability & PHI guard', layer: 0, nx: 0.52, ny: 0.19 },
];

const PIPELINE_ORDER = ['fhir', 'embed', 'vectordb', 'rag', 'llm', 'langgraph', 'mcp'];

const CORE_EDGES: [string, string][] = [
  ['fhir', 'rag'],
  ['fhir', 'llm'],
  ['embed', 'vectordb'],
  ['vectordb', 'rag'],
  ['rag', 'llm'],
  ['llm', 'langgraph'],
  ['langgraph', 'mcp'],
  ['mcp', 'llm'],
  ['embed', 'llm'],
];

interface AmbientPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

interface PulsePacket {
  fromId: string;
  toId: string;
  progress: number;
  speed: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
}

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedId, setSelectedId] = useState<string>('vectordb');
  const [traceActive, setTraceActive] = useState(false);

  const selectedRef = useRef<string>('vectordb');
  const triggerTraceRef = useRef<() => void>(() => {});

  useEffect(() => {
    selectedRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let tick = 0;

    const pointer = { x: -999, y: -999, active: false };
    let hoveredCoreId: string | null = null;
    const ambient: AmbientPoint[] = [];
    const pulses: PulsePacket[] = [];
    const shockwaves: Shockwave[] = [];
    let traceTimer = 0;
    let traceStep = -1;

    const getCorePos = (def: CoreNodeDef) => {
      // Smooth continuous orbital motion so the whole graph feels alive
      const orbitX = Math.sin(tick * 1.15 + def.nx * 10) * 11 + Math.cos(tick * 0.65 + def.ny * 7) * 5;
      const orbitY = Math.cos(tick * 1.05 + def.ny * 12) * 10 + Math.sin(tick * 0.72 + def.nx * 8) * 4;
      return {
        x: Math.max(46, Math.min(width - 46, def.nx * width + orbitX)),
        y: Math.max(66, Math.min(height - 74, 52 + def.ny * Math.max(120, height - 122) + orbitY)),
      };
    };

    const colorForLayer = (layer: 0 | 1 | 2) =>
      layer === 0 ? '#60A5FA' : layer === 1 ? '#A78BFA' : '#22D3EE';

    const spawnShockwave = (x: number, y: number, color: string) => {
      shockwaves.push({ x, y, r: 8, maxR: 86, alpha: 0.9, color });
    };

    const spawnNeighborsPulses = (nodeId: string, burst = false) => {
      const def = CORE_NODES.find((n) => n.id === nodeId);
      const color = def ? colorForLayer(def.layer) : '#22D3EE';
      CORE_EDGES.forEach(([a, b]) => {
        if (a === nodeId || b === nodeId) {
          pulses.push({
            fromId: a === nodeId ? a : b,
            toId: a === nodeId ? b : a,
            progress: 0,
            speed: (burst ? 0.032 : 0.02) + Math.random() * 0.012,
            color,
          });
        }
      });
    };

    const activateNode = (nodeId: string) => {
      const def = CORE_NODES.find((n) => n.id === nodeId);
      if (!def) return;
      setSelectedId(nodeId);
      selectedRef.current = nodeId;
      const pos = getCorePos(def);
      spawnShockwave(pos.x, pos.y, colorForLayer(def.layer));
      spawnNeighborsPulses(nodeId, true);
    };

    triggerTraceRef.current = () => {
      setTraceActive(true);
      traceStep = 0;
      traceTimer = 0;
      activateNode(PIPELINE_ORDER[0]);
      pulses.push({
        fromId: PIPELINE_ORDER[0],
        toId: PIPELINE_ORDER[1],
        progress: 0,
        speed: 0.032,
        color: '#22D3EE',
      });
    };

    const buildAmbient = () => {
      ambient.length = 0;
      const count = width < 420 ? 18 : 28;
      for (let i = 0; i < count; i++) {
        ambient.push({
          x: 24 + Math.random() * Math.max(40, width - 48),
          y: 56 + Math.random() * Math.max(80, height - 120),
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: 1.3 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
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
      buildAmbient();
    };

    resize();
    window.addEventListener('resize', resize);

    const findNearestCore = (px: number, py: number) => {
      let best: string | null = null;
      let bestDist = 66;
      for (const def of CORE_NODES) {
        const pos = getCorePos(def);
        const d = Math.hypot(px - pos.x, py - pos.y);
        if (d < bestDist) {
          bestDist = d;
          best = def.id;
        }
      }
      return best;
    };

    const handlePoint = (clientX: number, clientY: number, isClickOrTap: boolean) => {
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      pointer.x = px;
      pointer.y = py;
      pointer.active = true;

      const hit = findNearestCore(px, py);
      if (hit) {
        canvas.style.cursor = 'pointer';
        if (isClickOrTap || hit !== hoveredCoreId) {
          hoveredCoreId = hit;
          activateNode(hit);
        }
      } else {
        hoveredCoreId = null;
        canvas.style.cursor = 'crosshair';
        if (isClickOrTap) {
          spawnShockwave(px, py, '#22D3EE');
          triggerTraceRef.current();
        }
      }
    };

    const onMove = (e: PointerEvent) => handlePoint(e.clientX, e.clientY, false);
    const onDown = (e: PointerEvent) => handlePoint(e.clientX, e.clientY, true);
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) handlePoint(t.clientX, t.clientY, true);
    };
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) handlePoint(t.clientX, t.clientY, false);
    };
    const onLeave = () => {
      pointer.active = false;
      hoveredCoreId = null;
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);

    // Kick off continuous ambient pulses immediately
    spawnNeighborsPulses('vectordb', false);

    const drawPill = (x: number, y: number, label: string, active: boolean, layer: 0 | 1 | 2) => {
      ctx.font = active
        ? '600 11.5px "JetBrains Mono", monospace'
        : '500 10.5px "JetBrains Mono", monospace';
      const padX = 12;
      const h = active ? 29 : 25;
      const w = ctx.measureText(label).width + padX * 2 + 6;
      const rx = x - w / 2;
      const ry = y - h / 2;

      const accent = colorForLayer(layer);
      const pulse = 0.72 + Math.sin(tick * 4 + (layer * 1.3)) * 0.28;

      // Continuous subtle ambient glow behind every pill, bright neon glow when active
      ctx.save();
      ctx.shadowColor = accent;
      ctx.shadowBlur = active ? 28 + pulse * 10 : 10 * pulse;
      ctx.beginPath();
      ctx.roundRect(rx, ry, w, h, 9);
      ctx.fillStyle = active ? 'rgba(15, 23, 42, 0.96)' : 'rgba(10, 16, 32, 0.88)';
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      ctx.roundRect(rx, ry, w, h, 9);
      ctx.strokeStyle = active ? accent : `${accent}88`;
      ctx.lineWidth = active ? 2 : 1.15;
      ctx.stroke();

      // Inner halo ring on active status dot
      ctx.beginPath();
      ctx.arc(rx + 10, y, active ? 4.5 * pulse + 1 : 2.8, 0, Math.PI * 2);
      ctx.fillStyle = active ? `${accent}44` : `${accent}22`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(rx + 10, y, active ? 2.6 : 2, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();

      ctx.fillStyle = active ? '#FFFFFF' : '#E2E8F0';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, rx + 18, y + 0.5);
    };

    const draw = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      // Rotating dashed radar rings
      const cx = width * 0.5;
      const cy = height * 0.48;
      const maxR = Math.min(width, height) * 0.42;
      [0.44, 0.74, 1.0].forEach((scale, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tick * (idx % 2 === 0 ? 0.14 : -0.1));
        ctx.beginPath();
        ctx.arc(0, 0, maxR * scale, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 1 ? 'rgba(139, 92, 246, 0.16)' : 'rgba(59, 130, 246, 0.12)';
        ctx.lineWidth = 1;
        ctx.setLineDash(idx === 2 ? [5, 10] : [2, 12]);
        ctx.stroke();
        ctx.restore();
      });

      // Ambient drifting particles + soft nearby links
      for (const p of ambient) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 16 || p.x > width - 16) p.vx *= -1;
        if (p.y < 52 || p.y > height - 64) p.vy *= -1;

        const a = 0.35 + Math.sin(tick * 2.4 + p.phase) * 0.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${a})`;
        ctx.fill();
      }

      // Compute core node positions
      const posMap = new Map<string, { x: number; y: number; def: CoreNodeDef }>();
      for (const def of CORE_NODES) {
        const pos = getCorePos(def);
        posMap.set(def.id, { ...pos, def });
      }

      const activeId = selectedRef.current;

      // Advance automated query trace if running
      if (traceStep >= 0) {
        traceTimer += 1;
        if (traceTimer > 28) {
          traceTimer = 0;
          traceStep += 1;
          if (traceStep < PIPELINE_ORDER.length - 1) {
            const fromId = PIPELINE_ORDER[traceStep];
            const toId = PIPELINE_ORDER[traceStep + 1];
            activateNode(fromId);
            pulses.push({ fromId, toId, progress: 0, speed: 0.036, color: '#22D3EE' });
          } else if (traceStep === PIPELINE_ORDER.length - 1) {
            activateNode(PIPELINE_ORDER[traceStep]);
          } else {
            traceStep = -1;
            setTraceActive(false);
          }
        }
      }

      // Live continuous signal stream so edges always feel alive
      if (pulses.length < 7 && Math.random() < 0.065) {
        const edge = CORE_EDGES[Math.floor(Math.random() * CORE_EDGES.length)];
        const flip = Math.random() > 0.5;
        pulses.push({
          fromId: flip ? edge[0] : edge[1],
          toId: flip ? edge[1] : edge[0],
          progress: 0,
          speed: 0.016 + Math.random() * 0.014,
          color: Math.random() > 0.45 ? '#22D3EE' : '#A78BFA',
        });
      }

      // Draw expanding glow shockwaves on hover/click/touch
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += 2.6;
        sw.alpha *= 0.94;
        if (sw.r >= sw.maxR || sw.alpha < 0.03) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.strokeStyle = sw.color;
        ctx.globalAlpha = sw.alpha;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Draw core connections
      for (const [aId, bId] of CORE_EDGES) {
        const a = posMap.get(aId);
        const b = posMap.get(bId);
        if (!a || !b) continue;
        const highlighted = aId === activeId || bId === activeId;

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        if (highlighted) {
          grad.addColorStop(0, 'rgba(34, 211, 238, 0.95)');
          grad.addColorStop(0.5, 'rgba(96, 165, 250, 0.9)');
          grad.addColorStop(1, 'rgba(167, 139, 250, 0.92)');
        } else {
          grad.addColorStop(0, 'rgba(59, 130, 246, 0.28)');
          grad.addColorStop(1, 'rgba(139, 92, 246, 0.24)');
        }

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = highlighted ? 2.2 : 1.05;
        ctx.stroke();
      }

      // Live glowing cursor spotlight & tether lines to nearby nodes
      if (pointer.active) {
        const pGrad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 90);
        pGrad.addColorStop(0, 'rgba(34, 211, 238, 0.22)');
        pGrad.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 90, 0, Math.PI * 2);
        ctx.fillStyle = pGrad;
        ctx.fill();

        for (const entry of posMap.values()) {
          const dist = Math.hypot(pointer.x - entry.x, pointer.y - entry.y);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(entry.x, entry.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 150) * 0.55})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      // Draw glowing traveling signal packets
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pk = pulses[i];
        pk.progress += pk.speed;
        if (pk.progress >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const a = posMap.get(pk.fromId);
        const b = posMap.get(pk.toId);
        if (!a || !b) {
          pulses.splice(i, 1);
          continue;
        }
        const x = a.x + (b.x - a.x) * pk.progress;
        const y = a.y + (b.y - a.y) * pk.progress;

        ctx.save();
        ctx.shadowColor = pk.color;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(x, y, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = `${pk.color}44`;
        ctx.fill();
      }

      // Draw interactive glowing pill nodes on top
      for (const def of CORE_NODES) {
        const entry = posMap.get(def.id);
        if (!entry) continue;
        drawPill(entry.x, entry.y, def.label, def.id === activeId, def.layer);
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const activeNode = CORE_NODES.find((n) => n.id === selectedId) ?? CORE_NODES[2];

  return (
    <div
      className="relative w-full h-[380px] sm:h-[440px] lg:h-[500px] rounded-2xl glass-panel overflow-hidden border border-slate-700/45 shadow-glass"
      aria-label="Interactive AI architecture and Vector DB neural graph"
      role="region"
    >
      {/* Top HUD */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-700/35 bg-obsidian/55 backdrop-blur-md z-10">
        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-secondary">
          <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_rgba(34,211,238,0.9)] animate-pulse" />
          <span>neural_graph.runtime</span>
        </div>

        <button
          type="button"
          onClick={() => triggerTraceRef.current()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan/35 bg-cyan/10 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan hover:bg-cyan/20 transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          {traceActive ? 'Tracing query...' : 'Simulate Query'}
        </button>
      </div>

      {/* Subtle inner radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(59,130,246,0.16), rgba(139,92,246,0.07) 48%, transparent 74%)',
        }}
      />

      <canvas ref={canvasRef} className="block w-full h-full" />

      {/* Bottom responsive telemetry readout */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-700/35 bg-obsidian/65 backdrop-blur-md z-10">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="text-cyan font-semibold">{activeNode.label}</span>
            <span className="text-slate-600">→</span>
            <span className="text-ink-secondary truncate">{activeNode.role}</span>
          </div>
        </div>
        <span className="hidden sm:inline font-mono text-[10px] text-ink-muted shrink-0">
          Hover or click nodes
        </span>
      </div>
    </div>
  );
}
