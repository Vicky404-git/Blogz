---
title: "NNN >:D"
date: "2026-12-02"
excerpt: "NNN = No Nut November OR Neurvana Neural Net"
---


# Neurvana — Building a Tiny Neural Network Engine From Scratch

*Or: what happens when you decide to stop calling PyTorch and start building the machinery yourself.*

---

I've been messing around with neural networks for a while. Usually, the workflow is pretty straightforward: import a framework, define a model, throw some data at it, train, and hope the loss goes down.

But at some point, I got curious about what was happening underneath all those abstractions.

What actually happens when a layer performs a forward pass? How are weights represented? What if we could make the model use less memory? What does inference look like when you aren't relying on an entire ML framework to do the heavy lifting?

And, naturally, I decided to make things more complicated for myself.

Meet **Neurvana**.

The name is Neurvana. That's it.

The repository is called `NNN`, which originally stood for **No Neuron November**. It was a stupid little name that stuck. I considered turning it into *Neurvana Neural Network* or *Neurvana Net November*, but honestly, No Neuron November has a better origin story. I'm keeping the project name simple.

---

## So, what exactly is Neurvana?

Neurvana is an experimental neural network engine built from scratch, primarily in C++17.

The idea is to explore low-bit neural networks, custom tensor operations, attention mechanisms, and a small inference pipeline without depending on an external ML framework at runtime.

The current architecture combines:

- A custom contiguous tensor implementation.
- Ternary weights: `{-1, 0, +1}`.
- 2-bit packed weight storage.
- Per-token INT8 activation quantization.
- RMSNorm and SubLN.
- Causal self-attention with Rotary Position Embeddings (RoPE).
- A byte-level BPE tokenizer.
- A C++ inference engine.
- A browser-based visualisation system.

It's not a general-purpose deep learning framework, and I'm not trying to make it one. It's an experiment in understanding and implementing the pieces that usually sit behind a framework.

## The rabbit hole: ternary weights

One of the main things I wanted to experiment with was low-bit quantization.

Normal neural network weights are commonly stored as floating-point numbers. That gives us precision, but it also costs memory and can make computation expensive.

Neurvana uses ternary weights:

`-1`, `0`, and `+1`.

Instead of storing every weight as a 32-bit float in the packed representation, each weight gets a 2-bit code:

| Value | Code |
|---|---|
| 0 | `00` |
| +1 | `01` |
| -1 | `10` |

Four weights fit into one byte.

The implementation also keeps a scaling factor, calculated from the average absolute magnitude of the original weights, so the quantized values retain a useful approximation of their original scale.

You'll see the project refer to this as **1.58-bit ternary quantization**, following the BitNet terminology. The actual storage here is 2 bits per weight, because each ternary value occupies a 2-bit slot. That's an important distinction.

The interesting part is how multiplication works.

For a ternary weight, multiplying an activation by `+1` is just addition. Multiplying by `-1` is subtraction. Multiplying by `0` means doing nothing.

So the packed ternary matrix multiplication uses additions and subtractions rather than floating-point weight multiplications.

At least, that's the idea behind this implementation. Whether it wins in real-world performance depends on the workload and hardware — something worth measuring rather than assuming.

## BitLinear: putting the pieces together

The `BitLinear` layer is where several of these ideas meet.

Its forward path can perform:

1. Optional SubLN (RMSNorm).
2. Per-token symmetric INT8 activation quantization.
3. Ternary weight quantization and packing.
4. An integer accumulation loop using additions and subtractions.
5. Rescaling to produce the output tensor.

The layer also retains FP32 master weights during training. The quantized representation is used in the forward pass, while the backward pass uses a Straight-Through Estimator (STE) to approximate gradients through the quantization operation.

This is one of the more interesting parts of the project because it means the training representation and inference representation aren't necessarily the same thing.

There's still plenty to investigate here, especially around numerical behaviour and how much accuracy is lost through quantization.

## The actual network

The current `NNNCore` is a compact, single-block architecture.

The flow looks roughly like this:

```text
Input embeddings
      |
   RMSNorm
      |
  BitLinear Q, K, V
      |
   Apply RoPE
      |
 Causal Self-Attention
      |
 Residual Connection
      |
   BitLinear FFN
      |
     ReLU
      |
 Residual Connection
      |
   Output tensor
```

The attention mechanism uses a causal mask, so a token can't attend to future tokens.

RoPE (Rotary Position Embeddings) is applied to the query and key projections to encode positional information.

The feed-forward network uses two `BitLinear` layers, with normalization and ternary weights.

It's intentionally small. There are no stacked transformer blocks or multi-head attention in the current core. This is an experimental foundation, not a production-scale language model.

## Python trains. C++ runs.

One thing worth clarifying: Neurvana isn't completely independent of ML frameworks.

The current training and export script lives in `scripts/train_export.py`. It uses PyTorch and NumPy to train the model, apply the ternary STE behaviour, train the byte-level BPE tokenizer, and export a binary `.nnn` checkpoint.

The C++ side loads that checkpoint and performs inference using the custom implementation.

The rough pipeline is:

```text
Training corpus
      |
      v
Python + PyTorch
      |
      v
Tokenizer + Model Training
      |
      v
Binary .nnn Checkpoint
      |
      v
C++17 Inference Engine
      |
      v
Autoregressive Generation
      |
      v
Terminal + Browser Visualisation
```

The checkpoint format has versioning, and the C++ loader currently includes a compatibility path for the earlier version exported by the Python script.

So, no, I'm not claiming that I wrote an entire automatic differentiation framework or a complete training stack in C++. The point is to own more of the inference machinery and understand how the pieces fit together.

## A little bit of visualisation

I didn't want the model to be a black box that just spits out text.

Neurvana includes terminal visualisation and a browser-based circuit inspector. The code can expose neuron activations, attention information, and ternary weight structure.

There's also an SVG trace-report system that exports attention heatmaps during inference.

It's not some magical interpretability solution. A heatmap doesn't explain everything a model has learned. But being able to inspect intermediate values is useful when you're debugging an implementation and trying to understand what the network is actually doing.

## Testing the machinery

There is a C++ test suite under `tests/`.

It covers tensor operations, ternary packing and multiplication, BitLinear behaviour, tokenizer round-trips, causal attention masking, and numerical gradient checks.

The repository also has a GitHub Actions workflow intended to compile and run the tests and generation binary.

These tests are useful checks for individual pieces of the implementation. They don't prove that the model is useful, that training converges on arbitrary datasets, or that the quantized implementation is faster than conventional alternatives.

Those are separate questions.

## What's next?

There's a lot left to do.

Some things I'm interested in exploring:

- Multi-head attention and stacked network blocks.
- Better training and checkpoint workflows.
- More systematic numerical and performance benchmarks.
- Improving the inference path.
- Vision and audio input encoders.
- Better inspection and visualisation of internal model behaviour.

The multimodal part is still an idea for the future, not something the current implementation supports.

I also want to understand where the quantization actually helps and where it introduces unnecessary compromises. A clever representation is nice, but it means very little if the implementation is slower or less useful in practice.

---

## Why build this at all?

Honestly, because I wanted to understand what was happening underneath the abstractions.

It's easy to use a framework and get something running. It's a different experience when you have to think about tensor layouts, memory representation, quantization, gradients, attention masks, checkpoint formats, and inference yourself.

Neurvana is still experimental. There are things to improve, things to verify, and probably a few questionable decisions I'll regret later.

But that's kind of the point.

**Build it. Break it. Figure out why it broke. Repeat.**

Repository: [github.com/Vicky404-git/NNN](https://github.com/Vicky404-git/NNN)
