---
title: "Representation Learning for Stack Overflow Posts: How Far Are We?"
collection: publications
category: manuscripts
permalink: /publication/2024-so-post-representation
excerpt: "Do the purpose-built models for Stack Overflow posts still beat general pre-trained transformers? We check systematically, then show that domain-adaptive pre-training beats both."
date: 2024-08-01
venue: "ACM Transactions on Software Engineering and Methodology (TOSEM)"
venue_short: "TOSEM"
authors: "Junda He, Xin Zhou, Bowen Xu, Ting Zhang, Kisub Kim, Zhou Yang, Ferdian Thung, Ivana Clairine Irsan, David Lo"
paperurl: "https://doi.org/10.1145/3635711"
arxiv: "https://arxiv.org/abs/2303.06853"
---

Stack Overflow posts mix prose, code, and markup, and a line of SE research has built dedicated representation
models for them. Whether those models still earn their complexity against general-purpose pre-trained transformers had
not been checked systematically.

We evaluate RoBERTa, Longformer, GPT2, CodeBERT, GraphCodeBERT, seBERT, CodeT5, PLBart, and CodeGen against the prior
state of the art, Post2Vec and BERTOverflow. We then propose SOBERT, which continues pre-training on Stack Overflow
text, and find that it improves performance consistently across all three tasks considered.
