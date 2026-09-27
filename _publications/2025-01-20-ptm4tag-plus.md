---
title: "PTM4Tag+: Tag Recommendation of Stack Overflow Posts with Pre-trained Models"
collection: publications
category: first
key: F4
venue_type: journal
short: "PTM4Tag+"
permalink: /publication/2025-ptm4tag-plus
excerpt: "An extended study of tag recommendation for Stack Overflow posts using a triplet of independent pre-trained models over a post's title, description, and code."
date: 2025-01-20
venue: "Empirical Software Engineering (EMSE), 30(28)"
venue_short: "EMSE"
authors: "Junda He, Bowen Xu, Zhou Yang, DongGyun Han, Chengran Yang, Jiakun Liu, Zhipeng Zhao, David Lo"
paperurl: "https://doi.org/10.1007/s10664-024-10576-z"
arxiv: "https://arxiv.org/abs/2408.02311"
---

A Stack Overflow post is not one blob of text: the title, the prose description, and the code block carry different
signals, and flattening them into a single sequence throws that structure away. PTM4Tag+ keeps them separate, encoding
each with its own pre-trained model in a triplet architecture before fusing the representations for tag prediction.

This extended version broadens the earlier ICPC study across a wider set of pre-trained models — BERT-family encoders
alongside code-aware models such as CodeT5 — and reports which architectural choices actually pay for themselves. It
also examines the cost side, since a triplet of PTMs is three times the inference budget of a single one.
