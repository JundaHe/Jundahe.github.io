---
title: "AgentChaos: Chaos Engineering for Agent Systems via Programmatic Fault Injection"
collection: publications
category: conferences
permalink: /publication/2026-agentchaos
excerpt: "Every agent system reaches its model over the same HTTP interface, so that is where we inject faults. Under 65 fault configurations, every system tested degrades, some losing 50 points of pass@1."
date: 2026-09-02
venue: "IEEE/ACM International Conference on Automated Software Engineering (ASE)"
venue_short: "ASE"
authors: "Gou Tan, Zhensu Sun, Jieke Shi, Ting Zhang, Zilong He, Qingfu Wu, Shuai Liang, Weifeng Sun, Junda He, Pengfei Chen, Chuanfu Zhang, Lwin Khin Shar, David Lo"
arxiv: "https://arxiv.org/abs/2608.06790"
code: "https://github.com/IntelligentDDS/AgentChaos"
---

An LLM agent system inherits every failure mode of a distributed system, and adds a component that will happily
narrate its way past any of them. The failure reaches the user as a confident answer rather than an error.

Because all agent systems reach LLMs through the same HTTP interface, AgentChaos injects crash, omission, and value
faults on content and tool-call fields at that shared layer at runtime, with no source modification, and verifies that
each injected fault actually fired. Across multiple agent systems, benchmarks, and backbone models under 65 fault
configurations, every system degrades, with pass@1 dropping by up to 50 percentage points.
