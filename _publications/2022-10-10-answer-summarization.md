---
title: "Answer Summarization for Technical Queries: Benchmark and New Approach"
collection: publications
category: conferences
permalink: /publication/2022-answer-summarization
excerpt: "A developer asking a technical question gets a page of answers, not an answer. We build a 111-pair benchmark for summarizing them and TechSumBot to do the summarizing."
date: 2022-10-10
venue: "IEEE/ACM International Conference on Automated Software Engineering (ASE)"
venue_short: "ASE"
authors: "Chengran Yang, Bowen Xu, Ferdian Thung, Yucen Shi, Ting Zhang, Zhou Yang, Xin Zhou, Jieke Shi, Junda He, DongGyun Han, David Lo"
paperurl: "https://doi.org/10.1145/3551349.3560421"
arxiv: "https://arxiv.org/abs/2209.10868"
---

The answer to a technical question on Stack Overflow is spread across several posts, partly contradictory, and
padded with context the reader already has. Reading all of it is the price of asking, and until now there was no way to
evaluate a summarizer automatically.

We manually construct a benchmark of 111 query-summary pairs drawn from 382 Stack Overflow answers with 2,014 candidate
sentences. On top of it we propose TechSumBot, which runs three modules: usefulness ranking, centrality estimation, and
redundancy removal.
