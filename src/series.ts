// Chapter numbers come from the order below. A chapter becomes a link once a
// post with the same `series` and `part` is published.
type Text = { en: string; ko: string };
export type Chapter = Text & { topics?: Text[] };
export type Series = {
  title: Text;
  description: Text;
  groups: { title?: Text; chapters: Chapter[] }[];
};

const t = (en: string, ko: string): Text => ({ en, ko });
const ch = (en: string, ko: string, ...topics: [string, string][]): Chapter => ({
  en,
  ko,
  topics: topics.map(([e, k]) => t(e, k)),
});

/** A series that has its own site. */
export const learnWasmtime = {
  href: t('https://dotcom07.github.io/learn-wasmtime/', 'https://dotcom07.github.io/learn-wasmtime/ko/'),
  title: t('Learn Wasmtime Internals: Build a WebAssembly Runtime in Rust', 'Wasmtime 소스 코드 분석: Rust로 WebAssembly 런타임 만들기'),
  description: t(
    "In this series, we'll read the Wasmtime source code and build a small WebAssembly runtime, compiler, and virtual machine in Rust.",
    'Wasmtime source code를 읽으면서 작은 WebAssembly runtime, compiler, virtual machine을 Rust로 직접 만들어 봅니다.',
  ),
};

export const series = {
  vla: {
    title: t('Understanding VLA: From Vision Transformers to Robot Actions', 'VLA 이해하기: Vision Transformer에서 로봇 행동까지'),
    description: t(
      'Vision-language-action models built up from their foundations, ending with what they cost to run on real hardware.',
      'Vision-language-action model을 기초부터 쌓아 올리고, 실제 hardware에서 실행하는 비용까지 살펴봅니다.',
    ),
    groups: [
      {
        title: t('Foundations of Multimodal Models', '멀티모달 모델의 기초'),
        chapters: [
          ch('Vision Transformer (ViT)', 'Vision Transformer (ViT)',
            ['Image patches and patch embedding', 'Image Patch와 Patch Embedding'],
            ['Position embedding', 'Position Embedding'],
            ['The full computation of a Vision Transformer', 'Vision Transformer의 전체 연산 구조']),
          ch('Visual Representation Learning', '시각적 표현 학습',
            ['CLIP and contrastive learning', 'CLIP과 Contrastive Learning'],
            ['SigLIP and the sigmoid loss', 'SigLIP과 Sigmoid Loss'],
            ['DINOv2 and self-supervised learning', 'DINOv2와 Self-Supervised Learning'],
            ['Semantic and spatial features', 'Semantic Feature와 Spatial Feature']),
          ch('Vision-Language Models (VLM)', 'Vision-Language Model (VLM)',
            ['Image tokens and text tokens', '이미지 토큰과 텍스트 토큰'],
            ['Multimodal projector', 'Multimodal Projector'],
            ['Ways to combine images and language', '이미지와 언어의 결합 방식'],
            ['Prismatic VLM and PaliGemma', 'Prismatic VLM과 PaliGemma']),
        ],
      },
      {
        title: t('Foundations of Robot Learning', '로봇 학습의 기초'),
        chapters: [
          ch('Robot Policy', 'Robot Policy',
            ['Observations and actions', 'Observation과 Action'],
            ['State and proprioception', 'State와 Proprioception'],
            ['Joint space and Cartesian space', 'Joint Space와 Cartesian Space'],
            ['Robot control systems', '로봇 제어 시스템']),
          ch('Robot Learning', 'Robot Learning',
            ['Imitation learning', 'Imitation Learning'],
            ['Behavior cloning', 'Behavior Cloning'],
            ['Discrete and continuous actions', '이산 행동과 연속 행동'],
            ['Action chunking', 'Action Chunking']),
        ],
      },
      {
        title: t('Foundations of Generative Models', '생성 모델의 기초'),
        chapters: [
          ch('Autoregressive Generation', 'Autoregressive Generation',
            ['Conditional probability distributions', '조건부 확률분포'],
            ['Discrete token generation', 'Discrete Token Generation'],
            ['Discretizing continuous values', '연속값의 Discretization'],
            ['Training and inference', '학습과 추론 과정']),
          ch('Diffusion Models', 'Diffusion Model',
            ['Probability distributions and sampling', '확률분포와 Sampling'],
            ['Gaussian noise', 'Gaussian Noise'],
            ['Forward process', 'Forward Process'],
            ['Reverse process and denoising', 'Reverse Process와 Denoising'],
            ['Diffusion Policy', 'Diffusion Policy']),
          ch('Flow Matching', 'Flow Matching',
            ['Vector fields and velocity', 'Vector Field와 Velocity'],
            ['Probability paths', 'Probability Path'],
            ['Ordinary differential equations (ODE)', 'Ordinary Differential Equation (ODE)'],
            ['How flow matching is trained', 'Flow Matching의 학습 원리'],
            ['Conditional flow matching', 'Conditional Flow Matching'],
            ['Euler integration and inference', 'Euler Integration과 추론']),
        ],
      },
      {
        title: t('Inside VLA Architectures', 'VLA 아키텍처 분석'),
        chapters: [
          ch('OpenVLA', 'OpenVLA',
            ['Overall architecture', '전체 모델 아키텍처'],
            ['Vision encoder and projector', 'Vision Encoder와 Projector'],
            ['Action tokenization', 'Action Tokenization'],
            ['Autoregressive action generation', 'Autoregressive Action Generation'],
            ['Training and inference', '학습 및 추론 과정']),
          ch('π₀', 'π₀',
            ['Overall architecture', '전체 모델 아키텍처'],
            ['Action expert', 'Action Expert'],
            ['Attention mask', 'Attention Mask'],
            ['Action generation with flow matching', 'Flow Matching 기반 행동 생성'],
            ['Action chunking and the KV cache', 'Action Chunking과 KV Cache']),
        ],
      },
      {
        title: t('VLA from a Systems Perspective', '시스템 관점의 VLA'),
        chapters: [
          ch('VLA Inference and Optimization', 'VLA 추론 및 최적화',
            ['Tensor shapes and compute cost', 'Tensor Shape와 연산량 분석'],
            ['Prefill and decoding', 'Prefill과 Decoding'],
            ['Iterative flow matching steps', '반복적 Flow Matching 연산'],
            ['Memory-bound and compute-bound work', '메모리 병목과 연산 병목'],
            ['Quantization and NPU mapping', 'Quantization과 NPU Mapping']),
        ],
      },
    ],
  },
} satisfies Record<string, Series>;

export type SeriesId = keyof typeof series;
export const seriesIds = Object.keys(series) as [SeriesId, ...SeriesId[]];
export const chapters = (id: SeriesId): Chapter[] =>
  (series[id] as Series).groups.flatMap((g) => g.chapters);
