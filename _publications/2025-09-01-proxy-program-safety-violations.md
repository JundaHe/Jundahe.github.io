---
title: "Finding Safety Violations of AI-Enabled Control Systems Through the Lens of Synthesized Proxy Programs"
collection: publications
category: manuscripts
permalink: /publication/2025-proxy-program-safety-violations
excerpt: "Falsifying an AI controller directly is expensive and opaque. Synthify replaces it with a program of linear controllers, searches that cheap proxy for safety violations, and carries the candidates back."
date: 2025-09-01
venue: "ACM Transactions on Software Engineering and Methodology (TOSEM)"
venue_short: "TOSEM"
authors: "Jieke Shi, Zhou Yang, Junda He, Bowen Xu, Dongsun Kim, DongGyun Han, David Lo"
paperurl: "https://doi.org/10.1145/3715105"
arxiv: "https://arxiv.org/abs/2410.04986"
code: "https://github.com/soarsmu/Synthify"
---

Safety testing of a neural controller hits the same wall every time. The system under test is a black box, each
simulation is costly, and the violations that matter are rare.

Synthify is a two-phase falsification framework. It synthesizes a program of one or a few linear controllers as a cheap
proxy for the AI controller, searches the proxy for safety violations, and validates the candidates against the real
system. Over the same number of trials it reaches an 83.5% higher falsification success rate than PSY-TaLiRo while
running 5.6x faster.
