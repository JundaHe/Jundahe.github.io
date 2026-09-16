---
title: "Natural Attack for Pre-trained Models of Code"
collection: publications
category: conferences
permalink: /publication/2022-natural-attack-code
excerpt: "Adversarial examples for code models preserve semantics but not naturalness, so a human would spot them. ALERT preserves both, and still breaks CodeBERT and GraphCodeBERT."
date: 2022-05-21
venue: "IEEE/ACM International Conference on Software Engineering (ICSE)"
venue_short: "ICSE"
authors: "Zhou Yang, Jieke Shi, Junda He, David Lo"
paperurl: "https://doi.org/10.1145/3510003.3510146"
arxiv: "https://arxiv.org/abs/2201.08698"
code: "https://github.com/soarsmu/attack-pretrain-models-of-code"
---

An adversarial example against a code model is only a real threat if it looks like code somebody might write.
Prior attacks preserve operational program semantics while renaming identifiers to strings no developer would choose,
which makes them effective on paper and conspicuous in a diff.

ALERT, for naturalness-aware attack, is a black-box attack that preserves operational semantics and natural semantics
together. Against CodeBERT it succeeds at 53.62%, 27.79%, and 35.78% on vulnerability prediction, clone detection, and
code authorship attribution, and against GraphCodeBERT at 76.95%, 7.96%, and 61.47%.
