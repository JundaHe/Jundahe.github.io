---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
---

{% include base_path %}

<p class="cv-download">
  <a class="btn" href="{{ base_path }}/files/Junda-He-CV.pdf" download>
    <i class="fas fa-fw fa-file-pdf" aria-hidden="true"></i> Download CV (PDF)
  </a>
</p>

Ph.D. Candidate & Research Engineer, School of Computing and Information Systems,
Singapore Management University.

## Education

- **Ph.D., Computer Science** — Singapore Management University, Singapore<br>
  *2022.08 – present.* School of Computing and Information Systems.
  Advised by Prof. David Lo ([SOAR](https://soarsmu.github.io/) group).
- **M.Sc., Software Engineering (Distinction)** — University College London, United Kingdom<br>
  *2019.09 – 2020.12.* Department of Computer Science.
- **B.Sc., Computer Science (First Class Honours)** — University College London, United Kingdom<br>
  *2016.09 – 2019.06.* Department of Computer Science.

## Experience

- **Research Engineer**, Singapore Management University
- **Research Assistant**, China Academy of Industrial Internet
- **Software Engineer**, iCarbonX

## Research interests

- **Evaluating large language models and agents** — rigorous and scalable evaluation of LLMs and agentic
  systems: LLM-as-a-judge, benchmark construction, data contamination, and reference-free assessment.
- **LLMs and agents for software engineering** — agentic and LLM-based techniques across the software
  development lifecycle: code generation, review, testing, and maintenance.
- **Trustworthy and reliable AI systems** — testing, fault injection, and hardening the robustness and
  safety of AI-enabled and agentic systems.

## Publications

Names in **bold** are mine. See the [publications page]({{ base_path }}/publications/) for abstracts and links,
or [Google Scholar]({{ site.author.googlescholar }}) for the continuously updated list.

{% for category in site.publication_category %}
  {% assign posts_in_category = site.publications | where: "category", category[0] | sort: "date" | reverse %}
  {% if posts_in_category.size > 0 %}
### {{ category[1].title }}

{% for post in posts_in_category %}{% capture me_bold %}<strong>{{ site.author.name }}</strong>{% endcapture %}- {{ post.authors | replace: site.author.name, me_bold }}. "{{ post.title }}." *{{ post.venue }}*, {{ post.date | date: "%Y" }}.
{% endfor %}
  {% endif %}
{% endfor %}

## Honours and awards

- **SMU Research Excellence Award**, Singapore Management University — 2025
- **SCIS Dean's List**, Singapore Management University — 2025
- **SMU Presidential Doctoral Fellowship**, Singapore Management University — 2024, 2025
- **ACM SIGSOFT CAPS Travel Fund**, ACM SIGSOFT — 2024
- **Distinguished Reviewer**, IEEE Transactions on Software Engineering

## Professional service

**Program committees**

- Junior Program Committee, MSR 2026, 2024 (Technical Track)
- Shadow Program Committee, ICSE 2025 (Research Track)

**Journal reviewing**

TSE (Distinguished Reviewer) · TOSEM · EMSE · JSS · Automated Software Engineering ·
CACM · TIST · Machine Learning · Neurocomputing

**Conference reviewing**

AAAI 2027 · ACL 2025 · UIST 2025

**Sub-reviewing**

ICSE 2022–2024 · ASE 2022–2025 · FSE 2023–2024 · SANER 2023

## Selected software

- [BigCodeBench](https://github.com/bigcode-project/bigcodebench) — code generation benchmark with diverse function
  calls and complex instructions (co-author, ICLR 2025)
- [PTM4Tag](https://github.com/soarsmu/PTM4Tag) — pre-trained-model tag recommendation for Stack Overflow posts

## Contact

<jundahe.2022@phdcs.smu.edu.sg>
