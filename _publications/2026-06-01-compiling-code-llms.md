---
title: "Compiling Code LLMs into Lightweight Executables"
collection: publications
category: conferences
permalink: /publication/2026-compiling-code-llms
excerpt: "A code model that needs a GPU server cannot sit inside an editor. Ditto compresses the weights and compiles the inference program, reaching 10.5x faster inference for 0.27% pass@1."
date: 2026-06-01
venue: "Proceedings of the ACM on Software Engineering (FSE)"
venue_short: "FSE"
authors: "Jieke Shi, Junda He, Zhou Yang, Chengran Yang, Mykhailo Klymenko, Thong Hoang, Xiwei Xu, Zhenchang Xing, David Lo"
paperurl: "https://doi.org/10.1145/3808196"
arxiv: "https://arxiv.org/abs/2603.29813"
---

The code models that work best are the ones least able to run where developers work. Serving them takes
accelerators and a network round trip, which rules out the tight, offline, inside-the-editor loop that makes a tool
feel like part of the workflow rather than a website.

Ditto optimizes the model and the inference program together. It compresses weights with a K-Means codebook scheme
inspired by product quantization, and adds an LLVM compilation pass that detects unoptimized GEMV operations and
replaces them with BLAS library calls. On Code Llama, MagicCoder, and OpenCodeInterpreter this gives up to 10.5x faster
inference, 6.4x lower memory, and 10.5x lower energy, at an average pass@1 loss of 0.27%.
