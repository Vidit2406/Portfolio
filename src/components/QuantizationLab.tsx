"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Cpu, Gauge, HardDrive, Layers, RotateCcw, Sparkles } from "lucide-react";

type ModelKey = "efficientnet" | "resnet50" | "mobilenet";
type PrecisionKey = "FP32" | "FP16" | "INT8" | "INT4";
type BackendKey = "pytorch_cpu" | "onnx_cpu" | "cuda_trt";

const MODELS: Record<
  ModelKey,
  { name: string; params: string; baseLatencyMs: number; baseSizeMb: number; baseMap: number }
> = {
  efficientnet: {
    name: "EfficientNet-B0",
    params: "5.3M",
    baseLatencyMs: 28.4,
    baseSizeMb: 21.2,
    baseMap: 89.2,
  },
  resnet50: {
    name: "ResNet-50",
    params: "25.6M",
    baseLatencyMs: 64.0,
    baseSizeMb: 97.8,
    baseMap: 91.5,
  },
  mobilenet: {
    name: "MobileNetV3-L",
    params: "5.4M",
    baseLatencyMs: 19.6,
    baseSizeMb: 21.6,
    baseMap: 86.4,
  },
};

const PRECISION_FACTORS: Record<
  PrecisionKey,
  { speedMult: number; sizeMult: number; mapDrop: number; label: string }
> = {
  FP32: { speedMult: 1.0, sizeMult: 1.0, mapDrop: 0.0, label: "Baseline Float32" },
  FP16: { speedMult: 0.78, sizeMult: 0.5, mapDrop: 0.12, label: "Half Precision" },
  INT8: { speedMult: 0.62, sizeMult: 0.26, mapDrop: 0.58, label: "Post-Training Quant" },
  INT4: { speedMult: 0.49, sizeMult: 0.15, mapDrop: 2.35, label: "Aggressive 4-bit" },
};

const BACKEND_FACTORS: Record<BackendKey, { speedMult: number; label: string }> = {
  pytorch_cpu: { speedMult: 1.0, label: "PyTorch (CPU)" },
  onnx_cpu: { speedMult: 0.76, label: "ONNX Runtime" },
  cuda_trt: { speedMult: 0.24, label: "CUDA / TensorRT" },
};

export function QuantizationLab() {
  const [model, setModel] = useState<ModelKey>("efficientnet");
  const [precision, setPrecision] = useState<PrecisionKey>("INT8");
  const [backend, setBackend] = useState<BackendKey>("onnx_cpu");
  const [pruning, setPruning] = useState<number>(20);

  const stats = useMemo(() => {
    const base = MODELS[model];
    const prec = PRECISION_FACTORS[precision];
    const back = BACKEND_FACTORS[backend];

    // Structured pruning reduces FLOPs sub-linearly and degrades mAP non-linearly past 30%
    const pruneSpeedFactor = 1 - (pruning / 100) * 0.48;
    const pruneSizeFactor = 1 - (pruning / 100) * 0.75;
    const pruneMapPenalty = pruning <= 25 ? pruning * 0.015 : 0.375 + Math.pow((pruning - 25) / 10, 1.85) * 0.75;

    const latencyMs = Math.max(1.2, base.baseLatencyMs * prec.speedMult * back.speedMult * pruneSpeedFactor);
    const baselineOnBackend = base.baseLatencyMs * back.speedMult;
    const latencyReductionPct = Math.max(0, ((baselineOnBackend - latencyMs) / baselineOnBackend) * 100);

    const sizeMb = Math.max(0.8, base.baseSizeMb * prec.sizeMult * pruneSizeFactor);
    const mapDrop = prec.mapDrop + pruneMapPenalty;
    const finalMap = Math.max(50, base.baseMap - mapDrop);
    const fps = Math.round(1000 / latencyMs);

    return {
      latencyMs: latencyMs.toFixed(1),
      latencyReductionPct: latencyReductionPct.toFixed(1),
      sizeMb: sizeMb.toFixed(1),
      sizeReductionPct: (((base.baseSizeMb - sizeMb) / base.baseSizeMb) * 100).toFixed(0),
      finalMap: finalMap.toFixed(2),
      mapDrop: mapDrop.toFixed(2),
      fps,
    };
  }, [model, precision, backend, pruning]);

  const applyVvdnPreset = () => {
    setModel("efficientnet");
    setPrecision("INT8");
    setBackend("onnx_cpu");
    setPruning(20);
  };

  const resetBaseline = () => {
    setPrecision("FP32");
    setBackend("pytorch_cpu");
    setPruning(0);
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#11151C]/90 p-5 sm:p-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Interactive Telemetry // PTQ & Pruning Simulator
          </div>
          <p className="mt-1 text-sm text-zinc-400">
            Explore how quantization precision, structured pruning, and runtime backends trade off latency against mAP.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={applyVvdnPreset}
            className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs text-emerald-300 transition hover:bg-emerald-500/20 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            VVDN Target Preset
          </button>
          <button
            onClick={resetBaseline}
            className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-zinc-300 transition hover:bg-white/10 cursor-pointer"
            title="Reset to FP32 Baseline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            FP32
          </button>
        </div>
      </div>

      {/* Controls Grid */}
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          {/* Architecture */}
          <div>
            <label className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Backbone Architecture
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(MODELS) as ModelKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setModel(key)}
                  className={`rounded-lg border px-2.5 py-2 text-left transition cursor-pointer ${
                    model === key
                      ? "border-emerald-400/60 bg-emerald-500/10 text-white"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20"
                  }`}
                >
                  <div className="text-xs font-medium">{MODELS[key].name}</div>
                  <div className="font-mono text-[10px] text-zinc-500">{MODELS[key].params}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Precision */}
          <div>
            <label className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Quantization Precision
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(Object.keys(PRECISION_FACTORS) as PrecisionKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setPrecision(key)}
                  className={`rounded-lg border py-2 font-mono text-xs transition cursor-pointer ${
                    precision === key
                      ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-200"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          {/* Execution Backend */}
          <div>
            <label className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Execution Backend
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(BACKEND_FACTORS) as BackendKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setBackend(key)}
                  className={`rounded-lg border px-2 py-2 font-mono text-[11px] transition cursor-pointer ${
                    backend === key
                      ? "border-amber-400/60 bg-amber-500/10 text-amber-200"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20"
                  }`}
                >
                  {BACKEND_FACTORS[key].label}
                </button>
              ))}
            </div>
          </div>

          {/* Structured Pruning Slider */}
          <div>
            <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
              <span className="uppercase tracking-wider text-zinc-400">Structured Weight Pruning</span>
              <span className="text-emerald-300">{pruning}% channels pruned</span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={5}
              value={pruning}
              onChange={(e) => setPruning(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-emerald-400"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-500">
              <span>0% (Dense)</span>
              <span>30% (Sweet Spot)</span>
              <span>60% (Sparse)</span>
            </div>
          </div>
        </div>

        {/* Live Telemetry Readout */}
        <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0B0D10] p-4 font-mono">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md border border-white/5 bg-white/[0.02] p-3">
              <div className="flex items-center gap-1.5 text-[10px] uppercase text-zinc-500">
                <Gauge className="h-3.5 w-3.5 text-emerald-400" />
                Inference Latency
              </div>
              <div className="mt-1.5 text-2xl font-semibold text-white">
                {stats.latencyMs}
                <span className="ml-1 text-xs font-normal text-zinc-400">ms</span>
              </div>
              <div className="mt-1 text-[11px] text-emerald-400">
                -{stats.latencyReductionPct}% vs FP32
              </div>
            </div>

            <div className="rounded-md border border-white/5 bg-white/[0.02] p-3">
              <div className="flex items-center gap-1.5 text-[10px] uppercase text-zinc-500">
                <Cpu className="h-3.5 w-3.5 text-amber-400" />
                Throughput
              </div>
              <div className="mt-1.5 text-2xl font-semibold text-white">
                {stats.fps}
                <span className="ml-1 text-xs font-normal text-zinc-400">FPS</span>
              </div>
              <div className="mt-1 text-[11px] text-zinc-400">Batch size = 1</div>
            </div>

            <div className="rounded-md border border-white/5 bg-white/[0.02] p-3">
              <div className="flex items-center gap-1.5 text-[10px] uppercase text-zinc-500">
                <HardDrive className="h-3.5 w-3.5 text-sky-400" />
                Model Footprint
              </div>
              <div className="mt-1.5 text-2xl font-semibold text-white">
                {stats.sizeMb}
                <span className="ml-1 text-xs font-normal text-zinc-400">MB</span>
              </div>
              <div className="mt-1 text-[11px] text-sky-400">
                -{stats.sizeReductionPct}% memory
              </div>
            </div>

            <div className="rounded-md border border-white/5 bg-white/[0.02] p-3">
              <div className="flex items-center gap-1.5 text-[10px] uppercase text-zinc-500">
                <Layers className="h-3.5 w-3.5 text-purple-400" />
                Validation mAP
              </div>
              <div className="mt-1.5 text-2xl font-semibold text-white">
                {stats.finalMap}
                <span className="ml-0.5 text-xs font-normal text-zinc-400">%</span>
              </div>
              <div
                className={`mt-1 text-[11px] ${
                  Number(stats.mapDrop) <= 1.0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                -{stats.mapDrop}% Δ ({Number(stats.mapDrop) <= 1.0 ? "Within budget" : "Degraded"})
              </div>
            </div>
          </div>

          {/* Visual Retention Bar */}
          <div className="mt-4 border-t border-white/10 pt-3">
            <div className="mb-1.5 flex justify-between text-[11px] text-zinc-400">
              <span>Accuracy Retention Budget (&lt;1.0% drop target)</span>
              <span className={Number(stats.mapDrop) <= 1.0 ? "text-emerald-400" : "text-rose-400"}>
                {Number(stats.mapDrop) <= 1.0 ? "PASS" : "WARN"}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className={`h-full rounded-full ${
                  Number(stats.mapDrop) <= 1.0 ? "bg-emerald-400" : "bg-rose-400"
                }`}
                animate={{ width: `${Math.min(100, Number(stats.finalMap))}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}