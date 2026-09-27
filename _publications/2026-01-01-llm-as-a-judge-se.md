---
title: "LLM-as-a-Judge for Software Engineering: Literature Review, Vision, and the Road Ahead"
collection: publications
category: first
key: F1
venue_type: journal
selected: true
short: "LLM-as-a-Judge for SE"
permalink: /publication/2026-llm-as-a-judge-se
excerpt: "LLMs are increasingly used to grade the artifacts other LLMs produce. We review how SE research actually uses this paradigm, where it breaks, and what a trustworthy version would require."
date: 2026-01-01
venue: "ACM Transactions on Software Engineering and Methodology (TOSEM)"
venue_short: "TOSEM"
authors: "Junda He, Jieke Shi, Terry Yue Zhuo, Christoph Treude, Jiamou Sun, Zhenchang Xing, Xiaoning Du, David Lo"
paperurl: "https://doi.org/10.1145/3797276"
arxiv: "https://arxiv.org/abs/2510.24367"
---

Pushing LLMs into the software development lifecycle produced far more artifacts — patches, tests, reviews, summaries —
than anyone can evaluate by hand, and the field responded by having LLMs grade each other. That move is convenient and
mostly unexamined.

We survey the SE studies that adopt the LLM-as-a-judge paradigm, analyze the limitations they share, and identify the
research gaps that keep these judges from being dependable: unstable agreement with developers, prompt and position
sensitivity, and evaluation setups that cannot distinguish a good judge from a lucky one. The paper closes with a
roadmap for building judges whose verdicts a practitioner could reasonably act on.

An earlier version of this work circulated as *From Code to Courtroom: LLMs as the New Software Judges*
([arXiv:2503.02246](https://arxiv.org/abs/2503.02246)).
