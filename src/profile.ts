import type { Lang } from './site';
type Text = Record<Lang, string>;
type Entry = { name: Text; href?: string; when?: Text; notes: Text[] };

const t = (en: string, ko = en): Text => ({ en, ko });

export const company = { name: 'Mobilint', href: 'https://www.mobilint.com/' };
export const links = [
  { name: 'GitHub', href: 'https://github.com/dotcom07' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/dotcom07/' },
];

type Contribution = { pr: number; open?: boolean; text: Text; result?: Text };

/**
 * Results are the numbers reported in each pull request. Entries with a result are shown, the rest folded.
 * Remove `open` once a pull request is merged.
 */
export const contributions: { project: string; repo: string; items: Contribution[] }[] = [
  {
    project: 'Wasmtime',
    repo: 'bytecodealliance/wasmtime',
    items: [
      { pr: 15596,
        text: t('Inlined extended opcode decoding in the Pulley interpreter loop.', 'Pulley interpreter loop의 extended opcode decoding을 inline.'),
        result: t('22% fewer cycles on Apple M4 Pro, 7% fewer on x86-64 (geomean, 29 benchmarks)', 'Cycles 22% 감소 (Apple M4 Pro), 7% 감소 (x86-64), 29개 benchmark geomean') },
      { pr: 15653,
        text: t('Simplified uadd_overflow_trap to iadd in Cranelift when it cannot overflow.', 'Cranelift에서 overflow가 일어날 수 없는 uadd_overflow_trap을 iadd로 simplify.'),
        result: t('Up to 8% fewer cycles on GC benchmarks (Pulley, Apple M4 Pro)', 'GC benchmark cycles 최대 8% 감소 (Pulley, Apple M4 Pro)') },
      { pr: 15601,
        text: t('Skipped redundant zero-extends of scalar comparison results in Pulley.', 'Pulley에서 scalar comparison 결과의 불필요한 zero-extend 제거.'),
        result: t('59% fewer zext8 instructions in compiled benchmarks', 'Compiled benchmark의 zext8 instruction 59% 감소') },
      { pr: 15816, open: true,
        text: t('Remove the Engine reference count from StoreFiber.', 'StoreFiber에서 Engine reference count 제거.'),
        result: t('63% less time per call_async on 4 threads (Apple M4 Pro)', 'call_async 시간 4 threads에서 63% 감소 (Apple M4 Pro)') },
      { pr: 14545, text: t(
        'Fixed compilation of f16 vector bit operations on riscv64 without Zvfh.',
        'riscv64에서 Zvfh 없이 f16 vector bit operation을 compile하지 못하던 문제 수정.') },
      { pr: 14524, text: t(
        'Fixed a compiler panic in inline memory copies on targets without vector support.',
        'Vector를 지원하지 않는 target의 inline memory copy에서 나던 compiler panic 수정.') },
      { pr: 14522, text: t(
        'Fixed f16 and f128 comparisons with zero in the Cranelift interpreter.',
        'Cranelift interpreter에서 f16, f128을 0과 비교한 결과가 틀리던 문제 수정.') },
      { pr: 14521, text: t(
        'Widened f16 comparisons to f32 on aarch64 without FP16.',
        'FP16이 없는 aarch64에서 f16 comparison을 f32로 widen.') },
      { pr: 15762, open: true, text: t(
        'Add support for the Zve vector extensions on riscv64.',
        'riscv64 Zve vector extension 지원 추가.') },
    ],
  },
  {
    project: 'Apache TVM',
    repo: 'apache/tvm',
    items: [
      { pr: 20903,
        text: t('Skipped future KV tiles in causal ragged prefill.', 'Causal ragged prefill에서 future KV tile 연산 생략.'),
        result: t('Up to 1.83x faster kernel on Metal (Apple M4 Pro)', 'Metal kernel 최대 1.83x speedup (Apple M4 Pro)') },
      { pr: 21009, open: true,
        text: t('Skip KV tiles outside the sliding window in paged prefill.', 'Paged prefill에서 sliding window 밖의 KV tile 연산 생략.'),
        result: t('Up to 8.7x faster kernel on Metal (Apple M4 Pro), 15.2x on OpenCL (Adreno 740)', 'Kernel 최대 8.7x speedup (Metal, Apple M4 Pro), 15.2x speedup (OpenCL, Adreno 740)') },
      { pr: 21015, open: true,
        text: t('Split prefill softmax rows across SIMD lanes on Metal.', 'Metal에서 prefill softmax row를 SIMD lane으로 분할.'),
        result: t('1.34x to 1.49x faster prefill kernel (Apple M4 Pro)', 'Prefill kernel 1.34x–1.49x speedup (Apple M4 Pro)') },
      { pr: 21053, open: true, text: t(
        'Apply the per-layer sliding window in ragged prefill.',
        'Ragged prefill에 layer별 sliding window 적용.') },
      { pr: 21018, open: true, text: t(
        'Fix time_evaluator in the browser runtime over RPC.',
        'Browser runtime의 RPC time_evaluator 오류 수정.') },
    ],
  },
];

export const cv: { title: Text; entries: Entry[]; more?: Entry[] }[] = [
  {
    title: t('Experience', '경력'),
    entries: [
      { name: t('Mobilint'), href: company.href, when: t('Jul 2026 – Present', '2026.07 – 현재'), notes: [
        t('NPU Compiler Engineer'),
        t('Compiler backend, AI compiler, hardware-aware optimization'),
      ] },
      { name: t('Big Data Systems & AI Lab, Yonsei University'), when: t('Jun 2025 – Apr 2026', '2025.06 – 2026.04'), notes: [
        t('Undergraduate Intern'),
        t('Distributed ML systems optimization, quantum annealing for combinatorial optimization'),
      ] },
    ],
    more: [
      { name: t('Blockchain at Yonsei'), href: 'https://www.linkedin.com/company/blockchain-at-yonsei/', when: t('Jan 2026 – Jun 2026', '2026.01 – 2026.06'), notes: [t('Software Engineer')] },
      { name: t('Blockchain at Yonsei'), href: 'https://www.linkedin.com/company/blockchain-at-yonsei/', when: t('Mar 2024 – Mar 2025', '2024.03 – 2025.03'), notes: [t('Project Manager')] },
      { name: t('KATUSA, Eighth U.S. Army'), when: t('May 2021 – Nov 2022', '2021.05 – 2022.11'), notes: [t('Sergeant, Unit Supply / Logistics Support')] },
    ],
  },
  {
    title: t('Education', '학력'),
    entries: [
      { name: t('Yonsei University', '연세대학교'), when: t('Mar 2021 – Feb 2027 (expected)', '2021.03 – 2027.02 (졸업 예정)'), notes: [
        t('Business Administration (AI Business), double major in Computer Science', '경영학과(AI 경영 심화전공), 컴퓨터과학과 복수전공'),
        t('Overall GPA 4.26 / 4.30, CS GPA 4.28 / 4.30', '전체 GPA 4.26 / 4.30, CS GPA 4.28 / 4.30'),
        t('Academic honors in seven semesters; Dunamu blockchain scholarship (2025)', '성적우수상 7회, 두나무 블록체인 장학금(2025)'),
      ] },
    ],
  },
  {
    title: t('Projects', '프로젝트'),
    entries: [
      { name: t('Argus'), href: 'https://github.com/dotcom07/ARGUS', when: t('May 2026 – Jul 2026', '2026.05 – 2026.07'), notes: [
        t('Verified capture SDK for photo evidence. Kotlin, Rust, Android Key Attestation, Solana', '사진 증거를 위한 verified capture SDK. Kotlin, Rust, Android Key Attestation, Solana'),
      ] },
      { name: t('VESTAr'), href: 'https://github.com/VESTAr-BAY/vestar-contracts', when: t('Mar 2026 – Apr 2026', '2026.03 – 2026.04'), notes: [
        t('Fully onchain K-pop voting platform on Status Network. Solidity, React', 'Status Network 기반 fully onchain K-pop 투표 플랫폼. Solidity, React'),
      ] },
      { name: t('Isaac'), href: 'https://github.com/ISAAC-chatbot/isaac_rag', when: t('Nov 2024 – Jul 2025', '2024.11 – 2025.07'), notes: [
        t('RAG chatbot for Yonsei University administration. OpenSearch, LangGraph, React Native', '연세대학교 행정 정보 RAG chatbot. OpenSearch, LangGraph, React Native'),
      ] },
    ],
  },
];
