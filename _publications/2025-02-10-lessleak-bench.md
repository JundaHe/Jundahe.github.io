---
title: "LessLeak-Bench: A First Investigation of Data Leakage in LLMs Across 83 Software Engineering Benchmarks"
collection: publications
category: preprints
key: P2
venue_type: preprint
short: "LessLeak-Bench"
permalink: /publication/2025-lessleak-bench
excerpt: "A large-scale measurement of how much of 83 SE benchmarks already appears in LLM pre-training data — and a leakage-filtered version of those benchmarks."
date: 2025-02-10
venue: "arXiv preprint"
venue_short: "arXiv"
authors: "Xin Zhou, Martin Weyssow, Ratnadira Widyasari, Ting Zhang, Junda He, Yunbo Lyu, Jianming Chang, Beiqi Zhang, Dan Huang, David Lo"
arxiv: "https://arxiv.org/abs/2502.06215"
---

Every benchmark result for an LLM carries an unstated assumption: that the model has not already seen the answers.
Nobody had measured whether that holds for the benchmarks software engineering research actually uses.

We quantify overlap between LLM pre-training corpora and 83 SE benchmarks. Average leakage turns out to be low — about
4.8% for Python, 2.8% for Java, and 0.7% for C/C++ benchmarks — but it is distributed very unevenly, and the few
heavily contaminated benchmarks are enough to distort conclusions drawn from them. We release LessLeak-Bench, a
leakage-filtered version of these benchmarks, so future comparisons start from clean data.
