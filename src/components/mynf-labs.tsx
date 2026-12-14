"use client";

import { useState } from "react";

type SliderProps = {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  display: string;
  onChange: (value: number) => void;
};

function Slider({ id, label, min, max, step, value, display, onChange }: SliderProps) {
  return (
    <div className="row">
      <label htmlFor={id}>{label}</label>
      <input
        type="range"
        id={id}
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
      <output className="val" htmlFor={id}>
        {display}
      </output>
    </div>
  );
}

const presets = [
  { weight: 3.1, name: "mynf on the M5 Pro" },
  { weight: 19.7, name: "A dense 35B model at 4.5 bits" },
  { weight: 70, name: "The same at 16 bits" },
];

export function BandwidthFloor() {
  const [weight, setWeight] = useState(3.1);
  const [bandwidth, setBandwidth] = useState(270);
  const [maxWeight, setMaxWeight] = useState(40);
  const ms = (weight / bandwidth) * 1000;
  const rate = 1000 / ms;

  return (
    <section className="lab" id="calc">
      <h3>Try it: the bandwidth floor</h3>
      <Slider
        id="gb"
        label="Weights read per token"
        min={0.5}
        max={maxWeight}
        step={0.1}
        value={weight}
        display={weight.toFixed(1) + " GB"}
        onChange={setWeight}
      />
      <Slider
        id="bw"
        label="Memory bandwidth"
        min={100}
        max={800}
        step={5}
        value={bandwidth}
        display={bandwidth + " GB/s"}
        onChange={setBandwidth}
      />
      <div className="row">
        {presets.map((preset) => (
          <button
            key={preset.name}
            type="button"
            onClick={() => {
              setMaxWeight(Math.max(maxWeight, preset.weight));
              setWeight(preset.weight);
              setBandwidth(270);
            }}
          >
            {preset.name}
          </button>
        ))}
      </div>
      <div className="big" aria-live="polite">
        <div className="hot">
          <b>{ms.toFixed(ms < 100 ? 1 : 0)} ms</b>
          <span>minimum time per token</span>
        </div>
        <div>
          <b>{rate.toFixed(rate < 10 ? 1 : 0)} tok/s</b>
          <span>best possible, one token per pass</span>
        </div>
      </div>
    </section>
  );
}

// GPU verification time in milliseconds for one through eight rows.
const costs = [14.4, 16.6, 18.8, 20.3, 21.4, 22.8, 24.0, 26.9];

export function RowChooser() {
  const [probability, setProbability] = useState(0.7);
  const [draft, setDraft] = useState(2.3);
  const rows = costs.map((cost, index) => {
    const expected = (1 - probability ** (index + 1)) / (1 - probability);
    const ms = draft + cost;
    return { label: index === 0 ? "1 row" : index + 1 + " rows", expected, ms, rate: (expected / ms) * 1000 };
  });
  const best = rows.reduce((a, b) => (b.rate > a.rate ? b : a));

  return (
    <section className="lab" id="spec">
      <h3>Try it: the row chooser</h3>
      <p>A simplified model: one chain, no side branches, with the measured GPU costs from my engine.</p>
      <Slider
        id="pa"
        label="Chance each next guess is right"
        min={0.3}
        max={0.95}
        step={0.01}
        value={probability}
        display={probability.toFixed(2)}
        onChange={setProbability}
      />
      <Slider
        id="dm"
        label="Draft time"
        min={0}
        max={6}
        step={0.1}
        value={draft}
        display={draft.toFixed(1) + " ms"}
        onChange={setDraft}
      />
      <div className="bars">
        {rows.map((row) => (
          <div key={row.label} className={row === best ? "bar best" : "bar"}>
            <span>{row.label}</span>
            <i style={{ width: (row.rate / best.rate) * 100 + "%" }} />
            <em>
              {row.expected.toFixed(2)} tok / {row.ms.toFixed(1)} ms = {Math.round(row.rate)}/s
            </em>
          </div>
        ))}
      </div>
      <div className="big" aria-live="polite">
        <div className="hot">
          <b>{best.label}</b>
          <span>best choice</span>
        </div>
        <div>
          <b>{Math.round(best.rate)} tok/s</b>
          <span>expected, before other overhead</span>
        </div>
      </div>
    </section>
  );
}

export function HalfFromByte() {
  const [byte, setByte] = useState(11);
  const half = 0x6400 | byte;
  const bits = half.toString(2).padStart(16, "0");

  return (
    <section className="lab" id="half">
      <h3>Try it: build a half from a byte</h3>
      <Slider
        id="bv"
        label="Stored value v"
        min={0}
        max={255}
        step={1}
        value={byte}
        display={String(byte)}
        onChange={setByte}
      />
      <div className="bits" role="img" aria-label={"Bits of the half value: " + bits}>
        {Array.from(bits, (bit, index) => {
          const exponent = index >= 1 && index <= 5;
          const active = index >= 8 && bit === "1";
          return (
            <span key={index} className={exponent ? "ex" : active ? "on" : ""}>
              {bit}
            </span>
          );
        })}
      </div>
      <p>Sign, exponent (grey), fraction. The red bits are v, OR-ed into 0x6400.</p>
      <div className="big" aria-live="polite">
        <div>
          <b>0x{half.toString(16).toUpperCase()}</b>
          <span>bit pattern</span>
        </div>
        <div>
          <b>{1024 + byte}</b>
          <span>as a half</span>
        </div>
        <div className="hot">
          <b>{byte}</b>
          <span>after subtracting 1024</span>
        </div>
      </div>
    </section>
  );
}
