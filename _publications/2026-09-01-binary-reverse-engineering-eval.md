---
title: "Beyond Text Matching: Towards Reference-Free Evaluation for Human-Oriented Binary Reverse Engineering"
collection: publications
category: conferences
permalink: /publication/2026-binary-reverse-engineering-eval
excerpt: "Reverse engineering output is scored by overlap with a reference, which penalizes correct answers phrased differently. We study LLM judges as a reference-free alternative and release BinJudgeBench."
date: 2026-09-01
venue: "IEEE/ACM International Conference on Automated Software Engineering (ASE)"
venue_short: "ASE"
authors: "Xiuwei Shang, Li Hu, Xiao Jiang, Jieke Shi, Junda He, Zhou Yang, Shaoyin Cheng, Guoqiang Chen, Weiming Zhang, David Lo"
arxiv: "https://arxiv.org/abs/2608.07038"
---

Human-oriented binary reverse engineering turns decompiled pseudocode into something an analyst can read, and
evaluating it is the hard part. Human evaluation does not scale, and automated metrics need test cases or high-quality
source references, so they mark down semantically equivalent output that happens to use different words.

This is the first systematic study of LLM-as-a-judge for human-oriented reverse engineering, across function name
recovery, binary code summarization, and decompilation optimization. We release BinJudgeBench, an expert-annotated
reference-free benchmark. LLM judges reach 63.20% average correlation with human judgment, against 35.04% for
traditional metrics.
