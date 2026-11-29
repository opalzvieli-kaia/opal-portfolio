"use client";

import { BrainCircuit, ChartNoAxesCombined, Database, LayoutDashboard, Pause, Play, Waypoints } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const center = { x: .5, y: .5 };
const domains = [
  { label: "AI", detail: "AI agents, language models, and retrieval", Icon: BrainCircuit, x: .23, y: .23 },
  { label: "Analytics", detail: "Statistical analysis, experiments, and visualization", Icon: ChartNoAxesCombined, x: .77, y: .26 },
  { label: "Engineering", detail: "Data preparation, pipelines, and APIs", Icon: Database, x: .23, y: .75 },
  { label: "Product", detail: "User flows, dashboards, and interactive systems", Icon: LayoutDashboard, x: .77, y: .77 },
];

const relationships = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 2]];
const defaultCaption = "Select a node to explore an area of my work.";

export function DataNetwork() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const plot = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const surface = canvas.current;
    const container = plot.current;
    const context = surface?.getContext("2d");
    if (!surface || !container || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let onScreen = true;
    let lastPaint = 0;

    function render(time: number) {
      if (!context) return;
      context.clearRect(0, 0, width, height);

      function link(from: typeof center, to: typeof center, color: string, dashed = false) {
        if (!context) return;
        context.strokeStyle = color;
        context.setLineDash(dashed ? [3, 5] : []);
        context.beginPath();
        context.moveTo(from.x * width, from.y * height);
        context.lineTo(to.x * width, to.y * height);
        context.stroke();
      }

      for (const [from, to] of relationships) {
        link(domains[from], domains[to], "#a35d7630", true);
      }
      domains.forEach((domain, index) => {
        const cursor = pointer.current;
        const near = cursor && Math.hypot(cursor.x - domain.x, cursor.y - domain.y) < .24;
        const strong = index === selected || Boolean(near && !motion.matches);
        link(center, domain, strong ? "#a35d76" : "#a35d7675");

        if (!motion.matches && !paused) {
          const progress = (time / 5600 + index * .24) % 1;
          const x = (center.x + (domain.x - center.x) * progress) * width;
          const y = (center.y + (domain.y - center.y) * progress) * height;
          context.fillStyle = strong ? "#8f4c66" : "#af778d";
          context.beginPath();
          context.arc(x, y, strong ? 3.2 : 2.5, 0, Math.PI * 2);
          context.fill();
        }
      });
    }

    function animate(time: number) {
      if (time - lastPaint >= 32) {
        render(time);
        lastPaint = time;
      }
      frame = requestAnimationFrame(animate);
    }

    function syncAnimation() {
      cancelAnimationFrame(frame);
      render(performance.now());
      if (!motion.matches && !paused && onScreen) frame = requestAnimationFrame(animate);
    }

    function resize() {
      if (!surface || !container || !context) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = container.clientHeight;
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      render(performance.now());
    }

    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncAnimation();
    });
    resize();
    sizeObserver.observe(container);
    visibilityObserver.observe(container);
    motion.addEventListener("change", syncAnimation);
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      motion.removeEventListener("change", syncAnimation);
    };
  }, [paused, selected]);

  return (
    <section className="data-network" aria-labelledby="network-title">
      <div className="network-heading">
        <h2 id="network-title"><Waypoints size={18} aria-hidden="true" /> Areas of work</h2>
        <button
          type="button"
          className="network-motion"
          aria-label={paused ? "Play network animation" : "Pause network animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      </div>
      <div
        className="network-plot"
        ref={plot}
        onPointerMove={(event) => {
          if (event.pointerType === "touch") return;
          const bounds = event.currentTarget.getBoundingClientRect();
          pointer.current = { x: (event.clientX - bounds.left) / bounds.width, y: (event.clientY - bounds.top) / bounds.height };
        }}
        onPointerLeave={() => { pointer.current = null; }}
      >
        <canvas className="network-lines" ref={canvas} aria-hidden="true" />
        <div className="network-core"><Database size={16} aria-hidden="true" /> Data</div>
        {domains.map(({ label, Icon, x, y }, index) => (
          <button
            type="button"
            className="network-node"
            key={label}
            style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
            aria-pressed={selected === index}
            onClick={() => setSelected(selected === index ? null : index)}
          >
            <Icon size={16} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
      <p className="network-caption" aria-live="polite">
        {selected === null ? defaultCaption : domains[selected].detail}
      </p>
    </section>
  );
}
