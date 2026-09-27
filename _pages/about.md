---
permalink: /
title: "Junda He"
excerpt: "Ph.D. candidate at Singapore Management University. I make LLMs and AI agents trustworthy enough to rely on — by evaluating them rigorously and testing them systematically."
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

<p class="home-tagline">Ph.D. Candidate in Computer Science · Singapore Management University</p>

<p class="home-lead">
  My research makes <strong>large language models and AI agents trustworthy enough to rely on</strong> —
  by evaluating them rigorously and testing them systematically.
</p>

I am a PhD candidate at the [School of Computing and Information Systems](https://scis.smu.edu.sg/),
[Singapore Management University](https://www.smu.edu.sg/), advised by
[Prof. David Lo](http://www.mysmu.edu/faculty/davidlo/) as part of the [SOAR](https://soarsmu.github.io/) group.
Before SMU, I received an MSc in Software Engineering (Distinction) and a BSc in Computer Science
(First Class Honours) from [University College London](https://www.ucl.ac.uk/).

Benchmarks leak, automated judges disagree with developers, and learned agents fail in ways that ordinary tests never
reach. I work on both halves of that problem: building evaluations — such as
[LLM-as-a-judge]({{ base_path }}/publication/2026-llm-as-a-judge-se) and
[BigCodeBench](https://github.com/bigcode-project/bigcodebench) — whose numbers can be trusted, and building testing
techniques that find the failures of reinforcement-learning and LLM-based agents before users do.

<div class="home-stats">
  <div class="home-stat"><span class="home-stat__num">{{ site.publications.size }}</span><span class="home-stat__label">papers</span></div>
  {% assign n_first = site.publications | where: "category", "first" %}
  <div class="home-stat"><span class="home-stat__num">{{ n_first.size }}</span><span class="home-stat__label">first-authored</span></div>
  <div class="home-stat"><span class="home-stat__num">160+</span><span class="home-stat__label">models on the BigCodeBench leaderboard</span></div>
</div>

## News

<ul class="news-list">
{% for item in site.data.news limit: 6 %}
  <li class="news-item">
    <span class="news-item__date">{{ item.date }}</span>
    <span class="news-item__text">{{ item.text | markdownify | remove: "<p>" | remove: "</p>" | strip }}</span>
  </li>
{% endfor %}
</ul>

## Research

<div class="research-grid">
{% for theme in site.data.research %}
  <div class="research-card">
    <div class="research-card__icon"><i class="{{ theme.icon }}" aria-hidden="true"></i></div>
    <h3 class="research-card__title">{{ theme.title }}</h3>
    <p class="research-card__text">{{ theme.text }}</p>
    {% if theme.pubs %}
      <div class="research-card__pubs">
        {% for key in theme.pubs %}
          {% assign p = site.publications | where: "key", key | first %}
          {% if p %}
            {% capture p_body %}{{ p.content | strip_html | strip }}{% endcapture %}
            {% if p_body != "" %}{% assign p_href = base_path | append: p.url %}{% else %}{% assign p_href = base_path | append: "/publications/#" | append: p.key %}{% endif %}
            <a class="research-card__pub" href="{{ p_href }}" title="{{ p.title | escape }}">{% if p.short %}{{ p.short }}{% else %}{{ p.venue_short }} {{ p.date | date: "%Y" }}{% endif %}</a>
          {% endif %}
        {% endfor %}
      </div>
    {% endif %}
  </div>
{% endfor %}
</div>

## Selected publications

<p class="section-note">The papers I would point at first. The full list is on the <a href="{{ base_path }}/publications/">publications page</a>.</p>

{% assign selected = site.publications | where: "selected", true | sort: "date" | reverse %}
<ul class="pub-list">
{% for post in selected %}
  {% include pub-item.html post=post %}
{% endfor %}
</ul>

## Contact

The fastest way to reach me is email: <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>.
I am always happy to talk about agent evaluation, testing AI systems, benchmark design, or collaborations.
