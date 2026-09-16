---
title: "Greening Large Language Models of Code"
collection: publications
category: conferences
permalink: /publication/2024-greening-llms-of-code
excerpt: "Code models are deployed far more often than they are trained, so inference is where the energy cost lives. Avatar optimizes a deployable model for size, latency, energy, and carbon footprint at once."
date: 2024-04-15
venue: "IEEE/ACM International Conference on Software Engineering, Software Engineering in Society Track (ICSE SEIS)"
venue_short: "ICSE SEIS"
authors: "Jieke Shi, Zhou Yang, Hong Jin Kang, Bowen Xu, Junda He, David Lo"
paperurl: "https://doi.org/10.1145/3639475.3640097"
arxiv: "https://arxiv.org/abs/2309.04076"
code: "https://github.com/soarsmu/Avatar"
---

Environmental accounting for code models tends to stop at training, but a deployed model answers queries for
years afterwards. Inference is where the sustained cost sits, and it is paid on hardware that is nobody's research
budget.

Avatar derives a deployable model from a large language model of code, optimizing model size, inference latency, energy
consumption, and carbon footprint while keeping effectiveness comparable to the original.
