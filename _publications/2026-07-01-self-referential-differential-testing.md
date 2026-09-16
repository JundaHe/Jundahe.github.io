---
title: "Learning from the Test: Self-Referential Differential Testing for Deep RL Agents"
collection: publications
category: conferences
permalink: /publication/2026-self-referential-differential-testing
excerpt: "Testing deep RL agents stops at crashes, so agents that are safe but badly suboptimal ship unnoticed. Delta trains a challenger on the agent's own decisions and differentially tests it against itself."
date: 2026-07-01
venue: "ACM SIGSOFT International Symposium on Software Testing and Analysis (ISSTA)"
venue_short: "ISSTA"
authors: "Junda He, Jieke Shi, Zhou Yang, Mingfei Cheng, David Lo"
arxiv: "https://arxiv.org/abs/2608.22284"
---

Testing for deep reinforcement learning agents concentrates on safety-critical failures, which leaves policy
optimality unexamined. An agent that never crashes and quietly takes the expensive route still costs efficiency, user
trust, and money. The obstacle is the oracle problem: nothing says what the optimal action was.

Delta runs in two phases. It first safety-tests the agent under test while recording its decision data, then trains a
challenger agent on that data via offline reinforcement learning and compares the two differentially. The agent's own
behaviour becomes the reference, which makes differential testing usable where no second implementation exists.
