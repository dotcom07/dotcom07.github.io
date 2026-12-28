---
title: 'Writing template: equations, figures, and code'
description: How each element looks on a page. This draft appears in local development only.
date: 2026-12-28
category: computer-systems
draft: true
---

Copy this folder, rename it, and edit the block at the top. The folder name becomes the address of the post. To place a post in a series, add `series: wasmtime-internals` and `part: 1`.

## Figures

Put the image next to this file and refer to it by name. Both languages can share it.

![Four layers from a Wasm module through the compiler and runtime to the CPU](./layers.svg)

*One `i32.load`, followed down through each layer.*

## Equations

Inline math sits in the sentence: an access of $n$ bytes at index $i$ with offset $o$ is in bounds when $i + o + n \le L$, where $L$ is the size of the memory. Longer equations stand alone:

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

$$
\mathcal{L}_{\mathrm{CFM}}(\theta) = \mathbb{E}_{t,\,x_0,\,x_1}\left\| v_\theta(x_t, t) - (x_1 - x_0) \right\|^2, \qquad x_t = (1 - t)\,x_0 + t\,x_1
$$

## Code

Name the language after the backticks to get highlighting.

```rust
fn in_bounds(index: u32, offset: u32, size: u64, memory_len: u64) -> bool {
    // Widening to 64 bits first means the sum cannot wrap around.
    u64::from(index) + u64::from(offset) + size <= memory_len
}
```

```asm
ldr w0, [x1, x2]   // x1: base of linear memory, x2: index
```

### Linking to source

Link to a fixed commit or release tag, never to `main`, so that the lines still match years later. On GitHub, press `y` on a file to get that link.

## Tables

| Term | Meaning |
|---|---|
| Store | Owns the state of running instances |
| Module | Compiled code, not yet running |
