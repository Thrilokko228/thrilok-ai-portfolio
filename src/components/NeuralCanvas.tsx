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

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;
    let tick = 0;

    const pointer = { x: -999, y: -999, active: false };
    let hoveredCoreId: string | null = null;
    const ambient: AmbientPoint[] = [];
    const pulses: PulsePacket[] = [];
    let traceTimer = 0;
    let traceStep = -1;

    const getCorePos = (def: CoreNodeDef) => {
      const floatX = prefersReduced ? 0 : Math.sin(tick * 0.9 + def.nx * 9) * 5;
      const floatY = prefersReduced ? 0 : Math.cos(tick * 0.8 + def.ny * 11) * 5;
      return {
        x: def.nx * width + floatX,
        y: 52 + def.ny * Math.max(120, height - 122) + floatY,
      };
    };

    const spawnNeighborsPulses = (nodeId: string) => {
      CORE_EDGES.forEach(([a, b]) => {
        if (a === nodeId || b === nodeId) {
          pulses.push({
            fromId: a === nodeId ? a : b,
            toId: a === nodeId ? b : a,
            progress: 0,
            speed: 0.022 + Math.random() * 0.012,
            color: nodeId === 'vectordb' ? '#22D3EE' : '#60A5FA',
          });
        }
      });
    };

    triggerTraceRef.current = () => {
      setTraceActive(true);
      traceStep = 0;
      traceTimer = 0;
      pulses.push({
        fromId: PIPELINE_ORDER[0],
        toId: PIPELINE_ORDER[1],
        progress: 0,
        speed: 0.028,
        color: '#22D3EE',
      });
      setSelectedId(PIPELINE_ORDER[0]);
      selectedRef.current = PIPELINE_ORDER[0];
    };

    const buildAmbient = () => {
      ambient.length = 0;
      const count = width < 420 ? 14 : 22;
      for (let i = 0; i < count; i++) {
        ambient.push({
          x: 24 + Math.random() * Math.max(40, width - 48),
          y: 56 + Math.random() * Math.max(80, height - 120),
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: 1.2 + Math.random() * 1.1,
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
      let bestDist = 48;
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

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      const hit = findNearestCore(pointer.x, pointer.y);
      if (hit && hit !== hoveredCoreId) {
        hoveredCoreId = hit;
        setSelectedId(hit);
        selectedRef.current = hit;
        spawnNeighborsPulses(hit);
        canvas.style.cursor = 'pointer';
      } else if (!hit) {
        hoveredCoreId = null;
        canvas.style.cursor = 'crosshair';
      }
    };

    const onClick = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const hit = findNearestCore(e.clientX - rect.left, e.clientY - rect.top);
      if (hit) {
        setSelectedId(hit);
        selectedRef.current = hit;
        spawnNeighborsPulses(hit);
      } else {
        triggerTraceRef.current();
      }
    };

    const onLeave = () => {
      pointer.active = false;
      hoveredCoreId = null;
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('click', onClick);
    canvas.addEventListener('pointerleave', onLeave);

    const drawPill = (x: number, y: number, label: string, active: boolean, layer: 0 | 1 | 2) => {
      ctx.font = active
        ? '600 11px "JetBrains Mono", monospace'
        : '500 10.5px "JetBrains Mono", monospace';
      const padX = 11;
      const h = active ? 26 : 24;
      const w = ctx.measureText(label).width + padX * 2;
      const rx = x - w / 2;
      const ry = y - h / 2;

      const strokeBase =
        layer === 0
          ? 'rgba(96, 165, 250, 0.55)'
          : layer === 1
          ? 'rgba(167, 139, 250, 0.55)'
          : 'rgba(34, 211, 238, 0.55)';
      const strokeActive =
        layer === 0 ? '#60A5FA' : layer === 1 ? '#A78BFA' : '#22D3EE';

      // Soft outer halo when active
      if (active) {
        ctx.save();
        ctx.shadowColor = strokeActive;
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.roundRect(rx, ry, w, h, 8);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
        ctx.fill();
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.roundRect(rx, ry, w, h, 8);
        ctx.fillStyle = 'rgba(10, 15, 28, 0.86)';
        ctx.fill();
      }

      ctx.beginPath();
      ctx.roundRect(rx, ry, w, h, 8);
      ctx.strokeStyle = active ? strokeActive : strokeBase;
      ctx.lineWidth = active ? 1.6 : 1;
      ctx.stroke();

      // Status dot
      ctx.beginPath();
      ctx.arc(rx + 8.5, y, active ? 2.5 : 2, 0, Math.PI * 2);
      ctx.fillStyle = strokeActive;
      ctx.fill();

      ctx.fillStyle = active ? '#F8FAFC' : '#CBD5E1';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, rx + 15, y + 0.5);
    };

    const draw = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Concentric subtle radar rings
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxR = Math.min(width, height) * 0.43;
      [0.44, 0.74, 1.0].forEach((scale, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * scale, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 1 ? 'rgba(139, 92, 246, 0.12)' : 'rgba(59, 130, 246, 0.09)';
        ctx.lineWidth = 1;
        ctx.setLineDash(idx === 2 ? [4, 9] : []);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Ambient drifting particles
      for (const p of ambient) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 18 || p.x > width - 18) p.vx *= -1;
          if (p.y < 52 || p.y > height - 66) p.vy *= -1;
        }
        const a = 0.25 + Math.sin(tick * 2 + p.phase) * 0.12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148, 163, 184, ${a})`;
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
      if (traceStep >= 0 && !prefersReduced) {
        traceTimer += 1;
        if (traceTimer > 34) {
          traceTimer = 0;
          traceStep += 1;
          if (traceStep < PIPELINE_ORDER.length - 1) {
            const fromId = PIPELINE_ORDER[traceStep];
            const toId = PIPELINE_ORDER[traceStep + 1];
            setSelectedId(fromId);
            selectedRef.current = fromId;
            pulses.push({ fromId, toId, progress: 0, speed: 0.032, color: '#22D3EE' });
          } else if (traceStep === PIPELINE_ORDER.length - 1) {
            setSelectedId(PIPELINE_ORDER[traceStep]);
            selectedRef.current = PIPELINE_ORDER[traceStep];
          } else {
            traceStep = -1;
            setTraceActive(false);
          }
        }
      }

      // Subtle periodic heartbeat pulse on active node
      if (!prefersReduced && Math.floor(tick * 60) % 110 === 0) {
        spawnNeighborsPulses(activeId);
      }

      // Draw core connections
      for (const [aId, bId] of CORE_EDGES) {
        const a = posMap.get(aId);
        const b = posMap.get(bId);
        if (!a || !b) continue;
        const highlighted = aId === activeId || bId === activeId;

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        if (highlighted) {
          grad.addColorStop(0, 'rgba(34, 211, 238, 0.8)');
          grad.addColorStop(1, 'rgba(139, 92, 246, 0.72)');
        } else {
          grad.addColorStop(0, 'rgba(59, 130, 246, 0.22)');
          grad.addColorStop(1, 'rgba(139, 92, 246, 0.18)');
        }

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = highlighted ? 1.8 : 1;
        ctx.stroke();
      }

      // Cursor tether line to nearest node
      if (pointer.active && hoveredCoreId) {
        const target = posMap.get(hoveredCoreId);
        if (target) {
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(target.x, target.y);
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw & advance signal pulse packets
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

        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.25)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = pk.color;
        ctx.fill();
      }

      // Draw interactive pill nodes on top
      for (const def of CORE_NODES) {
        const entry = posMap.get(def.id);
        if (!entry) continue;
        drawPill(entry.x, entry.y, def.label, def.id === activeId, def.layer);
      }

      if (!prefersReduced) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('click', onClick);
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
