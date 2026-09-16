---
title: "Identifying and Mitigating API Misuse in Large Language Models"
collection: publications
category: manuscripts
permalink: /publication/2026-api-misuse-llm
excerpt: "Generated code calls real APIs incorrectly in ways that still compile and still read plausibly. We build a taxonomy of these misuses from thousands of annotated cases and repair them with Dr.Fix."
date: 2026-01-20
venue: "IEEE Transactions on Software Engineering (TSE)"
venue_short: "TSE"
authors: "Terry Yue Zhuo, Junda He, Jiamou Sun, Zhenchang Xing, David Lo, John Grundy, Xiaoning Du"
arxiv: "https://arxiv.org/abs/2503.22821"
---

Generated code fails in a way hand-written code usually does not: it calls a real API with the right shape and
the wrong semantics. The call type-checks, it reads naturally, and it is wrong, which is exactly the combination that
survives review.

This is the first large-scale study of API misuse in LLM-generated code, covering method selection and parameter usage
in Python and Java across StarCoder-7B, Qwen2.5-Coder-7B, and GitHub Copilot. We manually annotated 3,209 method-level
and 3,492 parameter-level misuses into four recurring types, then used that taxonomy to guide Dr.Fix, an LLM-based
repair approach that improves BLEU by up to 38.4 and exact match by up to 40 percentage points.
