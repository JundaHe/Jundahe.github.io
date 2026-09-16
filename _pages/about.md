---
permalink: /
title: "Junda He"
excerpt: "PhD candidate at Singapore Management University, working on AI for software engineering."
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

I am a Ph.D. candidate in Computer Science and a research engineer at the
[School of Computing and Information Systems](https://scis.smu.edu.sg/),
[Singapore Management University](https://www.smu.edu.sg/), advised by Prof. David Lo
as part of the [SOAR](https://soarsmu.github.io/) group. Before SMU, I received an M.Sc. in Software Engineering
and a B.Sc. in Computer Science from [UCL](https://www.ucl.ac.uk/).

My research is on **AI for software engineering**: I build LLM-based agents for software engineering tasks, and —
increasingly — I work on the harder half of that problem, which is knowing whether they actually work. Benchmarks leak,
automated judges disagree with developers, and headline numbers travel further than the caveats attached to them. My
recent work attacks this from several directions: surveying and structuring the
[LLM-as-a-judge]({{ base_path }}/publication/2026-llm-as-a-judge-se) literature for SE, measuring
[data leakage]({{ base_path }}/publication/2025-lessleak-bench) across the benchmarks the field relies on, building
[reference-free tests]({{ base_path }}/publication/2026-self-referential-differential-testing) for agents that act
over long horizons, and co-building
[BigCodeBench](https://github.com/bigcode-project/bigcodebench) as an evaluation that is hard to game.

## Research interests

- **Evaluating LLMs and agents** — LLM-as-a-judge, benchmark construction, data contamination, and
  reference-free assessment that stays rigorous as it scales
- **LLMs and agents for software engineering** — agentic techniques across the development lifecycle:
  code generation, review, testing, and maintenance
- **Trustworthy and reliable AI systems** — testing, fault injection, and hardening the robustness and
  safety of AI-enabled and agentic systems

## Selected publications

A full list is on the [publications page]({{ base_path }}/publications/); these are the ones I would point at first.

- **Learning from the Test: Self-Referential Differential Testing for Deep RL Agents**<br>
  *ACM SIGSOFT International Symposium on Software Testing and Analysis (ISSTA)*, 2026
- **LLM-as-a-Judge for Software Engineering: Literature Review, Vision, and the Road Ahead**<br>
  *ACM Transactions on Software Engineering and Methodology (TOSEM)*, 2026
- **LLM-Based Multi-Agent Systems for Software Engineering: Literature Review, Vision and the Road Ahead**<br>
  *ACM Transactions on Software Engineering and Methodology (TOSEM)*, 2025
- **BigCodeBench: Benchmarking Code Generation with Diverse Function Calls and Complex Instructions**<br>
  *International Conference on Learning Representations (ICLR)*, 2025
- **Curiosity-Driven Testing for Sequential Decision-Making Process**<br>
  *International Conference on Software Engineering (ICSE)*, 2024

## Honours

- SMU Research Excellence Award, 2025
- SCIS Dean's List, 2025
- SMU Presidential Doctoral Fellowship, 2024 and 2025
- Distinguished Reviewer, IEEE Transactions on Software Engineering

## Service

Junior PC for MSR 2026 and 2024, shadow PC for ICSE 2025, and reviewing for TSE, TOSEM, EMSE, and
several other journals and conferences. The full list is on my [CV]({{ base_path }}/cv/).

## Contact

The fastest way to reach me is email: <jundahe.2022@phdcs.smu.edu.sg>.
I am always happy to talk about agent evaluation, benchmark design, or collaborations.
