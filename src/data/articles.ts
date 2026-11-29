export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  code?: string;
}

export interface Article {
  slug: string;
  date: string;
  readTime: string;
  tag: string;
  title: string;
  summary: string;
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: "cutting-cnn-latency-with-onnx-ptq",
    date: "MAY 2026",
    readTime: "6 MIN READ",
    tag: "EDGE AI",
    title: "Cutting CNN Inference Latency by 32% Without Breaking mAP",
    summary:
      "Lessons from building an automated PyTorch-to-ONNX Post-Training Quantization and structured pruning pipeline under strict accuracy budgets.",
    sections: [
      {
        heading: "Why Raw PyTorch Models Stall at the Edge",
        paragraphs: [
          "Training a vision model in FP32 is forgiving, but deploying it on constrained hardware immediately exposes memory bandwidth and kernel overhead bottlenecks. Even lightweight backbones struggle when frame ingestion and inference share the same CPU budget.",
          "At Verelios Technologies, the goal wasn't just making a single model faster—it was engineering a repeatable benchmarking pipeline across execution backends so we could quantify every millisecond saved against validation mAP.",
        ],
      },
      {
        heading: "Post-Training Quantization + Structured Pruning",
        paragraphs: [
          "Naive INT8 quantization can quietly wreck detection heads if activation ranges aren't calibrated carefully. Pairing static PTQ with conservative structured channel pruning (staying under the 25–30% cliff) gave us the best tradeoff: a 32% drop in latency while keeping mAP degradation under 1%.",
        ],
        code: `# Conceptual ONNX Runtime static quantization flow
from onnxruntime.quantization import quantize_static, QuantType

quantize_static(
    model_input="backbone_pruned.onnx",
    model_output="backbone_int8.onnx",
    calibration_data_reader=calib_reader,
    weight_type=QuantType.QInt8,
)`,
      },
      {
        heading: "The Hidden Bottleneck: Preprocessing",
        paragraphs: [
          "Once inference drops into the tens of milliseconds, synchronous image decoding and resizing become the new bottleneck. Moving preprocessing into an asynchronous dynamic-batching pipeline removed frame-ingestion stalls and kept the execution backend saturated.",
        ],
      },
    ],
  },
  {
    slug: "local-first-deepfake-detection-satyascan",
    date: "APR 2026",
    readTime: "5 MIN READ",
    tag: "SYSTEMS",
    title: "Designing SatyaScan v2: Why Privacy-First Deepfake Detection Belongs On-Device",
    summary:
      "How combining EfficientNet-B0, Grad-CAM spatial heatmaps, and 5-frame temporal voting hit 97.9% fake recall over a local FastAPI backend.",
    sections: [
      {
        heading: "Single-Frame Classifiers Are Too Brittle",
        paragraphs: [
          "Frame-by-frame deepfake detectors look great on curated benchmarks and fall apart on compressed real-world video. Lighting shifts, motion blur, and compression artifacts cause wild prediction jitter between adjacent frames.",
          "In SatyaScan v2, we paired a fine-tuned EfficientNet-B0 backbone (88.74% frame accuracy, 0.93 AUC) with a sliding-window temporal voting algorithm. Aggregating confidence across consecutive frames pushed video-level fake recall to 97.9%.",
        ],
      },
      {
        heading: "Explainability via Grad-CAM",
        paragraphs: [
          "A raw probability score isn't enough for a user to trust a flag. Extracting Grad-CAM spatial activation maps directly onto face crops lets users verify whether the model is reacting to genuine blending artifacts around the jawline and eyes—or just background noise.",
        ],
      },
      {
        heading: "Zero Cloud Overhead",
        paragraphs: [
          "Shipping video frames to a remote server breaks privacy and adds network latency. Serving the model via an asynchronous local FastAPI endpoint keeps inference entirely on-device with zero external network overhead.",
        ],
      },
    ],
  },
  {
    slug: "preventing-lookahead-bias-in-rltradex",
    date: "JAN 2026",
    readTime: "7 MIN READ",
    tag: "RL & QUANT",
    title: "Why Most RL Trading Bots Fail Out-of-Sample (And How RLTradeX Avoids It)",
    summary:
      "Walk-forward validation, differential Sharpe rewards, and stress-testing PPO policies across 5,000+ episodes with realistic slippage.",
    sections: [
      {
        heading: "The Backtest Mirage",
        paragraphs: [
          "It's remarkably easy to train a Reinforcement Learning agent that prints a 300% backtest return—and loses money on day one of live trading. Standard random train/test splits leak regime information, and raw PnL rewards encourage reckless leverage.",
        ],
      },
      {
        heading: "Differential Sharpe Ratio & Walk-Forward Splits",
        paragraphs: [
          "In RLTradeX, I built a custom Gymnasium MDP environment using a differential Sharpe-ratio reward function so the PPO agent is explicitly penalized for variance, not just rewarded for raw return. Training across 10 years of OHLCV data with strict walk-forward splits yielded a 14.2% annualized return (+3.8% alpha) with a 1.15 Sharpe Ratio and <9.5% max drawdown.",
        ],
      },
      {
        heading: "Stress-Testing Under Friction",
        paragraphs: [
          "A strategy that only works with zero fees isn't a strategy. Running 5,000+ Monte Carlo simulation episodes with modeled transaction fees, variable slippage, and execution latency exposed fragile entry rules early—before trusting the policy.",
        ],
      },
    ],
  },
];