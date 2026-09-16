---
title: "Stealthy Backdoor Attack for Code Models"
collection: publications
category: manuscripts
permalink: /publication/2024-stealthy-backdoor-code-models
excerpt: "Backdoor triggers in code models are usually fixed snippets that defences can spot. AFRAIDOOR uses adversarial perturbations to produce input-specific triggers that survive detection."
date: 2024-03-01
venue: "IEEE Transactions on Software Engineering (TSE)"
venue_short: "TSE"
authors: "Zhou Yang, Bowen Xu, Jie M. Zhang, Hong Jin Kang, Jieke Shi, Junda He, David Lo"
paperurl: "https://doi.org/10.1109/TSE.2024.3361661"
arxiv: "https://arxiv.org/abs/2301.02496"
---

Poisoning a code model is only useful if the poison goes unnoticed. Existing backdoor attacks on code models rely
on fixed triggers, a dead-code statement or a renamed variable reused across every poisoned sample, which leaves them
detectable by automated defences and visible to anyone reading the data.

AFRAIDOOR, for adversarial feature as adaptive backdoor, uses adversarial perturbations to generate a trigger tailored
to each input. On CodeBERT, PLBART, and CodeT5 for code summarization and method name prediction, roughly 85% of
AFRAIDOOR triggers bypass spectral-signature defence, against under 12% for prior work. With a defence applied its
attack success rate stays at 77.05% and 92.98%, where baselines fall to around 10-12%.
