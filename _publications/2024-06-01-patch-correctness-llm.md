---
title: "Leveraging Large Language Model for Automatic Patch Correctness Assessment"
collection: publications
category: manuscripts
permalink: /publication/2024-patch-correctness-llm
excerpt: "Automated program repair overfits: patches pass every test and are still wrong. LLM4PatchCorrect assesses correctness using bug descriptions, traces, failing tests, and coverage alongside the patch."
date: 2024-06-01
venue: "IEEE Transactions on Software Engineering (TSE)"
venue_short: "TSE"
authors: "Xin Zhou, Bowen Xu, Kisub Kim, DongGyun Han, Hung Huu Nguyen, Thanh Le-Cong, Junda He, Bach Le, David Lo"
paperurl: "https://doi.org/10.1109/TSE.2024.3452252"
---

Automated program repair is bottlenecked on judgement rather than generation. A repair tool emits many patches
that pass the test suite, and someone has to decide which are actually correct, because the test suite is too weak to
make that call. This is the overfitting problem in APR.

LLM4PatchCorrect gives a large language model more to work with than the diff: bug descriptions, execution traces,
failing test cases, test coverage, and labeled patches from existing APR tools. It reaches 84.4% accuracy and 86.5% F1
on average.
