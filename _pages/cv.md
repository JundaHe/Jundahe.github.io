---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
---

{% include base_path %}

## Education

- **PhD in Computer Science**, Singapore Management University — *in progress*<br>
  School of Computing and Information Systems. Advised by Prof. David Lo ([SOAR](https://soarsmu.github.io/) group).
- **MSc in Software Engineering**, University College London (UCL)
- **BSc in Computer Science**, University College London (UCL)

## Experience

- **Research Engineer**, Singapore Management University<br>
  AI for software engineering: LLM-based agents, benchmark construction, and evaluation methodology.
- **Research Assistant**, China Academy of Industrial Internet
- **Software Engineer**, iCarbonX

## Research interests

- LLM-based agents and multi-agent systems for software engineering
- Evaluation and benchmarking of LLMs for code: LLM-as-a-judge, data leakage, developer-aligned metrics
- Reliability and robustness of AI systems that write, review, and test software

## Publications

See the [publications page]({{ base_path }}/publications/) for the full list, or
[Google Scholar]({{ site.author.googlescholar }}).

{% for category in site.publication_category %}
  {% assign posts_in_category = site.publications | where: "category", category[0] | sort: "date" | reverse %}
  {% if posts_in_category.size > 0 %}
### {{ category[1].title }}

{% for post in posts_in_category %}{% capture me_bold %}<strong>{{ site.author.name }}</strong>{% endcapture %}- {{ post.authors | replace: site.author.name, me_bold }}. "{{ post.title }}." *{{ post.venue }}*, {{ post.date | date: "%Y" }}.
{% endfor %}
  {% endif %}
{% endfor %}

## Selected software

- [BigCodeBench](https://github.com/bigcode-project/bigcodebench) — code generation benchmark with diverse function
  calls and complex instructions (co-author, ICLR 2025)
- [PTM4Tag](https://github.com/soarsmu/PTM4Tag) — pre-trained-model tag recommendation for Stack Overflow posts

## Service

<!-- 审稿、组委会、志愿服务等填在这里，例如：
- Reviewer, ACM Transactions on Software Engineering and Methodology (TOSEM)
- Sub-reviewer, ICSE / FSE / ASE
-->

*To be added.*

## Contact

<jundahe.2022@phdcs.smu.edu.sg>
