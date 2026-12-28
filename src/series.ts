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

export const series = {
  'wasmtime-internals': {
    title: t('Wasmtime Internals: A Source Code Deep Dive', 'Wasmtime Internals: 소스 코드로 파헤치기'),
    description: t(
      'What a runtime, a virtual machine, and a compiler really are, read from the source and followed down to the operating system and the CPU.',
      '런타임, 가상 머신, 컴파일러의 실체를 소스 코드로 읽고, 운영체제와 CPU까지 따라 내려갑니다.',
    ),
    groups: [
      {
        chapters: [
          ch('What Exactly Is a WebAssembly Runtime?', 'WebAssembly 런타임의 실체는 무엇인가?'),
          ch("Wasmtime's Architecture: From Wasm to Machine Code", 'Wasmtime 아키텍처: Wasm에서 기계어까지'),
          ch('Engine, Module, Store, and Instance', 'Engine, Module, Store, Instance'),
          ch('What Happens When You Call a Wasm Function?', 'Wasm 함수를 호출하면 무슨 일이 일어나는가?'),
          ch('VMContext and the Wasm Calling Convention', 'VMContext와 Wasm 호출 규약'),
          ch('Linear Memory, Bounds Checking, and Guard Pages', '선형 메모리, 경계 검사, 가드 페이지'),
          ch('Traps, Stack Unwinding, and Sandbox Isolation', '트랩, 스택 되감기, 샌드박스 격리'),
          ch('Async Execution, Fibers, and Stack Switching', '비동기 실행, 파이버, 스택 전환'),
          ch('Instance Allocation and Memory Pooling', '인스턴스 할당과 메모리 풀링'),
          ch('Inside Pulley: A Register-Based Virtual Machine', 'Pulley 내부: 레지스터 기반 가상 머신'),
          ch('Inside Cranelift: From Wasm to CLIF', 'Cranelift 내부: Wasm에서 CLIF까지'),
          ch("Cranelift's Optimization and Code Generation Pipeline", 'Cranelift의 최적화와 코드 생성 파이프라인'),
        ],
      },
    ],
  },
  vla: {
    title: t('Understanding VLA: From Vision Transformers to Robot Actions', 'VLA 이해하기: Vision Transformer에서 로봇 행동까지'),
    description: t(
      'Vision-language-action models built up from their foundations, ending with what they cost to run on real hardware.',
      '비전-언어-행동 모델을 기초부터 쌓아 올리고, 실제 하드웨어에서 실행하는 비용까지 살펴봅니다.',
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
