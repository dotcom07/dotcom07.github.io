---
title: '글 템플릿: 수식, 그림, 코드'
description: 각 요소가 어떻게 보이는지 확인하는 초안입니다. 로컬 개발 화면에만 나옵니다.
date: 2026-12-28
category: computer-systems
draft: true
---

이 폴더를 복사해 이름을 바꾸고 맨 위 항목을 수정하세요. 폴더 이름이 글 주소가 됩니다. 시리즈에 넣으려면 `series: wasmtime-internals`와 `part: 1`을 추가합니다.

## 그림

이미지를 이 파일 옆에 두고 이름으로 불러옵니다. 두 언어가 같은 이미지를 씁니다.

![Wasm 모듈에서 컴파일러와 런타임을 거쳐 CPU까지 이어지는 네 계층](./layers.svg)

*`i32.load` 하나가 각 계층을 따라 내려가는 과정.*

## 수식

문장 안에 넣을 수 있습니다. 메모리 크기가 $L$일 때, 인덱스 $i$와 오프셋 $o$에서 $n$바이트를 읽는 접근은 $i + o + n \le L$이면 범위 안입니다. 긴 수식은 따로 둡니다.

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

## 코드

```rust
fn in_bounds(index: u32, offset: u32, size: u64, memory_len: u64) -> bool {
    // 먼저 64비트로 넓히므로 덧셈이 넘치지 않는다.
    u64::from(index) + u64::from(offset) + size <= memory_len
}
```
