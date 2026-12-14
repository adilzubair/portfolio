"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, RotateCcw } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

// A synthetic two-parameter objective. Both the mesh and the optimizer use this function.
function loss(x: number, y: number) {
  const hill = (cx: number, cy: number, width: number) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / width);

  return (
    0.26 +
    0.99 * hill(-0.48, -0.47, 0.18) +
    0.72 * hill(0.56, -0.24, 0.17) +
    0.39 * hill(-0.77, 0.72, 0.13) +
    0.25 * hill(0.84, 0.83, 0.12) -
    0.24 * hill(0.08, 0.49, 0.21)
  );
}

function project(x: number, y: number) {
  const z = loss(x, y);
  return { u: 290 + 188 * x + 83 * y, v: 249 - 47 * x + 78 * y - 161 * z };
}

function descent() {
  let x = -0.455;
  let y = -0.42;
  const steps = [];
  const h = 0.001;
  for (let i = 0; i <= 10; i++) {
    const { u, v } = project(x, y);
    // Round plotted coordinates so browser and server math produce identical markup.
    steps.push({ u: u.toFixed(2), v: v.toFixed(2), loss: loss(x, y) });
    const dx = (loss(x + h, y) - loss(x - h, y)) / (2 * h);
    const dy = (loss(x, y + h) - loss(x, y - h)) / (2 * h);
    x -= 0.105 * dx;
    y -= 0.105 * dy;
  }
  return steps;
}

const steps = descent();
const last = steps.length - 1;

function drawSurface(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(3, 0, 0, 3, 0, 0);
  ctx.clearRect(0, 0, 580, 380);
  const styles = getComputedStyle(canvas);
  const blue = styles.getPropertyValue("--mesh").trim();
  const background = styles.getPropertyValue("--bg");
  const divisions = 52;

  // Draw back to front so a nearer ridge hides the grid behind it.
  const wash = ctx.createLinearGradient(0, 24, 0, 326);
  wash.addColorStop(0, blue + "66");
  wash.addColorStop(0.5, blue + "22");
  wash.addColorStop(1, blue + "00");

  for (let row = 0; row <= divisions; row++) {
    const y = (2 * row) / divisions - 1;
    const ridge = new Path2D();
    const links = new Path2D();
    for (let col = 0; col <= divisions; col++) {
      const x = (2 * col) / divisions - 1;
      const { u, v } = project(x, y);
      ridge.lineTo(u, v);
      if (row > 0) {
        const prev = project(x, y - 2 / divisions);
        links.moveTo(prev.u, prev.v);
        links.lineTo(u, v);
      }
    }
    const face = new Path2D(ridge);
    // Close each strip along the previous row.
    if (row > 0) {
      for (let col = divisions; col >= 0; col--) {
        const { u, v } = project((2 * col) / divisions - 1, y - 2 / divisions);
        face.lineTo(u, v);
      }
      ctx.fillStyle = background;
      ctx.fill(face);
      ctx.fillStyle = wash;
      ctx.fill(face);
    }
    ctx.strokeStyle = blue;
    ctx.lineWidth = 0.74;
    ctx.globalAlpha = 0.55;
    ctx.stroke(links);
    ctx.globalAlpha = 0.86;
    ctx.stroke(ridge);
    ctx.globalAlpha = 1;
  }
}

export function TrainingDemo() {
  return (
    <Dialog>
      <DialogTrigger className="row-link">
        <span>
          <span className="mono mb-3 block text-muted">Interactive demo</span>
          <span className="role-title">Gradient descent in ten steps</span>
        </span>
        <Maximize2 />
      </DialogTrigger>
      <DialogContent>
        <DialogTitle className="section-title pr-8">Gradient descent</DialogTitle>
        <DialogDescription className="my-4 leading-relaxed text-muted">
          Each step adjusts two model parameters to reduce the loss. Replay the ten steps on this simulated
          surface to see how the updates get smaller as the slope flattens.
        </DialogDescription>
        <LossLandscape />
      </DialogContent>
    </Dialog>
  );
}

function LossLandscape() {
  const surface = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(last);
  const running = step < last;

  useEffect(() => {
    const canvas = surface.current;
    if (!canvas) return;
    const redraw = () => drawSurface(canvas);
    redraw();
    const observer = new MutationObserver(redraw);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep(step + 1), 300);
    return () => clearTimeout(timer);
  }, [running, step]);

  return (
    <figure className="landscape" aria-label="Gradient descent on a simulated loss surface">
      <span className="sr-only">
        Ten updates lower the simulated loss from {steps[0].loss.toFixed(3)} to {steps[last].loss.toFixed(3)}.
      </span>
      <div className="plot">
        <canvas ref={surface} width="1740" height="1140" aria-hidden />
        <svg viewBox="0 0 580 380" aria-hidden>
          <polyline
            points={steps
              .slice(0, step + 1)
              .map(({ u, v }) => u + "," + v)
              .join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
          />
          {steps.slice(0, step + 1).map(({ u, v }, i) => (
            <circle
              key={i}
              cx={u}
              cy={v}
              r={i === step ? 6.5 : 4}
              fill="currentColor"
              stroke="var(--bg)"
              strokeWidth="1.6"
            />
          ))}
        </svg>
      </div>
      <figcaption className="mono">
        <span>Gradient descent</span>
        <span className="loss">loss {steps[step].loss.toFixed(3)}</span>
        <button
          type="button"
          className="icon-button"
          aria-label="Replay gradient descent"
          title="Replay gradient descent"
          aria-disabled={running}
          onClick={() => {
            if (!running) setStep(0);
          }}
        >
          <RotateCcw />
        </button>
      </figcaption>
    </figure>
  );
}
