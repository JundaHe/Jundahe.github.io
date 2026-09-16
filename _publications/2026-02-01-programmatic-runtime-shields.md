---
title: "Synthesizing Efficient and Permissive Programmatic Runtime Shields for Neural Policies"
collection: publications
category: manuscripts
permalink: /publication/2026-programmatic-runtime-shields
excerpt: "A runtime shield that intervenes too eagerly ruins the policy it protects, and one built from high-degree polynomials is too slow for the control loop. Aegis synthesizes shields as programs over linear constraints."
date: 2026-02-01
venue: "ACM Transactions on Software Engineering and Methodology (TOSEM)"
venue_short: "TOSEM"
authors: "Jieke Shi, Junda He, Zhou Yang, Djordje Zikelic, David Lo"
paperurl: "https://doi.org/10.1145/3773034"
arxiv: "https://arxiv.org/abs/2410.05641"
code: "https://github.com/soarsmu/AEGIS"
---

A neural control policy that is mostly safe is still unsafe, so deployments wrap it in a runtime shield that
intercepts unsafe actions. Such a shield has two failure modes rather than one. It can be too slow to run inside the
control loop, and it can be so restrictive that it overrides actions that were fine.

Aegis casts shield construction as sketch-based program synthesis, solved with counterexample-guided inductive
synthesis and Bayesian optimization. The synthesized shields use only linear functions and inequalities instead of the
high-degree polynomials prior work relies on, which is where the runtime cost went. Against the state of the art, Aegis
corrects all unsafe commands at 2.1x lower time overhead and 4.4x lower memory.
