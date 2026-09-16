---
title: "Can Identifier Splitting Improve Open-Vocabulary Language Model of Code?"
collection: publications
category: conferences
permalink: /publication/2022-identifier-splitting
excerpt: "Byte-pair encoding splits identifiers statistically, not the way a developer composed them. We test whether splitting along real word boundaries helps an open-vocabulary code model."
date: 2022-03-15
venue: "IEEE International Conference on Software Analysis, Evolution and Reengineering, Early Research Achievements Track (SANER ERA)"
venue_short: "SANER ERA"
authors: "Jieke Shi, Zhou Yang, Junda He, Bowen Xu, David Lo"
arxiv: "https://arxiv.org/abs/2201.01988"
code: "https://github.com/soarsmu/CodeNLM"
---

Open-vocabulary language models of code handle the endless supply of new identifier names by breaking them into
subtokens with byte-pair encoding. Those splits are statistical rather than linguistic, and they need not line up with
the words a developer composed the identifier from.

We investigate whether identifier splitting can augment byte-pair encoding in open-vocabulary code models, proposing
two strategies for combining them. On a C dataset, a hybrid strategy improves MRR on identifier prediction by 6.23%,
with entropy and R@10 improved by up to 2.02% and 3.68%.
