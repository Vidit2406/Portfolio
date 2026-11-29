export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  metrics: string[];
  stack: string[];
  github?: string;
  status: "PRODUCTION" | "RESEARCH" | "BENCHMARKED";
}

export interface Experience {
  role: string;
  org: string;
  location: string;
  period: string;
  highlights: string[];
}

export const PROFILE = {
  name: "Vidit Mishra",
  handle: "vidit.lab",
  role: "ML Systems Engineer",
  status: "Open to ML / AI Engineering Roles",
  headline: "I engineer lightweight, auditable AI systems—from edge-optimized vision models to mechanistic LLM safety.",
  philosophy:
    "Most AI demos break the moment they leave a cloud GPU. I care about what happens under real constraints: sub-second local inference, quantized weights that don't collapse accuracy, and models whose decisions can actually be audited.",
  email: "viditmishra13933@gmail.com",
  github: "https://github.com/Vidit2406",
  linkedin: "https://www.linkedin.com/in/vidit-mishra-55009a25b",
  location: "India",
  education: {
    degree: "B.Tech in Computer Science & Engineering (ML & Data Science)",
    school: "Central University of Jharkhand",
    period: "2022 – 2026",
    cgpa: "9.48 / 10.0",
  },
};

export const PROJECTS: Project[] = [
  {
    id: "satyascan",
    index: "01",
    title: "SatyaScan v2",
    tagline: "Privacy-first explainable deepfake detection pipeline",
    description:
      "Fine-tuned EfficientNet-B0 for binary frame classification with Grad-CAM spatial heatmaps and sliding-window temporal voting across video frames. Served via an async local FastAPI backend with zero external network overhead.",
    metrics: ["97.9% Fake Recall", "0.93 AUC", "88.74% Acc", "On-Device FastAPI"],
    stack: ["PyTorch", "EfficientNet-B0", "Grad-CAM", "FastAPI", "JavaScript"],
    github: "https://github.com/Vidit2406/SatyaScan-v2",
    status: "PRODUCTION",
  },
  {
    id: "rltradex",
    index: "02",
    title: "RLTradeX",
    tagline: "Reinforcement learning quantitative execution framework",
    description:
      "Custom Gymnasium MDP environment using a differential Sharpe-ratio reward function. Trained a PPO agent on 10 years of OHLCV data with strict walk-forward splits and stress-tested across 5,000+ episodes with modeled slippage and fees.",
    metrics: ["14.2% Ann. Return", "+3.8% Alpha", "1.15 Sharpe", "<9.5% Max DD"],
    stack: ["PyTorch", "Stable-Baselines3", "Gymnasium", "PPO", "Pandas"],
    github: "https://github.com/Vidit2406/RLTradeX",
    status: "BENCHMARKED",
  },
  {
    id: "ai-storm",
    index: "03",
    title: "AI-STORM",
    tagline: "Explainability & bias-drift auditing suite",
    description:
      "Diagnostic framework measuring attribution stability across SHAP, LIME, and Integrated Gradients under controlled input perturbations. Benchmarks fragility across RandomForest, XGBoost, and Neural Network architectures.",
    metrics: ["SHAP / LIME / IG", "Noise Stress-Tests", "Drift Telemetry"],
    stack: ["Python", "PyTorch", "XGBoost", "Scikit-learn", "SHAP"],
    github: "https://github.com/Vidit2406",
    status: "BENCHMARKED",
  },
  {
    id: "cot-probe",
    index: "04",
    title: "CoT Deception Probing",
    tagline: "Mechanistic anomaly detection in LLM reasoning traces",
    description:
      "Ongoing research investigating unfaithful Chain-of-Thought reasoning in language models. Combines residual-stream activation probing with dynamic activation steering to flag and correct deceptive reasoning paths.",
    metrics: ["Active Research", "Activation Steering", "Mechanistic Interp"],
    stack: ["PyTorch", "Transformers", "Linear Probes", "Python"],
    status: "RESEARCH",
  },
];

export const EXPERIENCE: Experience[] = [
  {
    role: "AI Intern",
    org: "Verelios Technologies",
    location: "Gurugram, India",
    period: "Jan 2026 – May 2026",
    highlights: [
      "Engineered an automated ONNX Runtime + PyTorch optimization pipeline benchmarking latency across execution backends.",
      "Implemented Post-Training Quantization (PTQ) and structured weight pruning on CNNs: 32% lower latency with <1% mAP drop.",
      "Built an async image preprocessing and dynamic batching pipeline to remove stream ingestion bottlenecks.",
    ],
  },
  {
    role: "Research Intern",
    org: "NIT Rourkela",
    location: "Rourkela, India",
    period: "Dec 2024 – Feb 2025",
    highlights: [
      "Built an image compositing pipeline combining MODNet matte extraction with Conditional GANs for lighting harmonization.",
      "Designed custom RAM pre-caching for a 5x training speedup and sub-second (<1s) inference latency.",
      "Formulated a Self-Supervised Learning (SSL) strategy to synthesize paired lighting alignment data.",
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    tag: "PAPER",
    title: "Reinforcement Learning for Finance: Applications, Challenges, and Future Directions",
    detail: "Authored and presented at a national conference on adaptive risk policies in algorithmic execution.",
  },
  {
    tag: "HACKATHON",
    title: "Martinovation 2025 — BitShift National Finalist",
    detail: "Selected as a national finalist for end-to-end rapid prototyping under 24-hour constraints.",
  },
  {
    tag: "ATHLETICS",
    title: "National-Level Basketball Player",
    detail: "Represented Navodaya Vidyalaya Samiti (NVS) at the National Basketball Tournament.",
  },
];

export const MARGIN_NOTES = [
  "Analyzing NSE/BSE market structure & risk-managed setups",
  "Solving chess endgames & newspaper Sudoku off-screen",
  "National-level basketball player (NVS)",
  "Obsessed with squeezing big-model performance onto local CPUs",
];