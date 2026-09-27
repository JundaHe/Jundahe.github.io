---
layout: page
title: "Curriculum Vitae"
permalink: /cv/
eyebrow: "CV"
subtitle: "Ph.D. Candidate in Computer Science, School of Computing and Information Systems, Singapore Management University."
---

{% include base_path %}

{% comment %}
  内容全部来自 _data/cv.yml（学历、经历、经费、奖项、报告、教学、服务、软件）
  和 _publications/（论文，按 _config.yml 的 publication_category 分组）。
  平时只改数据文件，不用碰这里。
{% endcomment %}

<nav class="jump-nav" aria-label="CV sections">
  <a href="#education">Education</a>
  <a href="#publications">Publications</a>
  <a href="#grants">Funding</a>
  <a href="#awards">Awards</a>
  <a href="#talks">Talks</a>
  <a href="#teaching">Teaching</a>
  <a href="#experience">Experience</a>
  <a href="#service">Service</a>
  <a href="#software">Software</a>
  <a href="mailto:{{ site.author.email }}" class="jump-nav__mail"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Contact</a>
</nav>

<h2 id="education">Education</h2>
<ul class="cv-list">
{% for e in site.data.cv.education %}
  <li class="cv-entry">
    <div class="cv-entry__date">{{ e.dates }}</div>
    <div class="cv-entry__body">
      <div class="cv-entry__title">{{ e.degree }}{% if e.honours %} <span class="cv-entry__honours">({{ e.honours }})</span>{% endif %}</div>
      <div class="cv-entry__org">{{ e.institution }}</div>
      {% if e.details %}<div class="cv-entry__details">{{ e.details | markdownify | remove: "<p>" | remove: "</p>" | strip }}</div>{% endif %}
    </div>
  </li>
{% endfor %}
</ul>

<h2 id="publications">Publications</h2>
<p class="section-note">
  Bracketed labels match the numbering in my CV. Details and links are on the
  <a href="{{ base_path }}/publications/">publications page</a>{% if site.author.googlescholar %}
  and <a href="{{ site.author.googlescholar }}">Google Scholar</a>{% endif %}.
</p>
{% for category in site.publication_category %}
  {% assign posts_in_category = site.publications | where: "category", category[0] | sort: "date" | reverse %}
  {% if posts_in_category.size > 0 %}
<h3 class="pub-section">{{ category[1].title }} <span class="pub-section__count">{{ posts_in_category.size }}</span></h3>
<ul class="pub-list pub-list--compact">
    {% for post in posts_in_category %}
      {% include pub-item.html post=post show_key=true %}
    {% endfor %}
</ul>
  {% endif %}
{% endfor %}

<h2 id="grants">Grants &amp; Funding</h2>
<ul class="cv-list">
{% for g in site.data.cv.grants %}
  <li class="cv-entry">
    <div class="cv-entry__date">{{ g.dates }}</div>
    <div class="cv-entry__body">
      <div class="cv-entry__title">{{ g.title }}</div>
      {% if g.details %}<div class="cv-entry__details">{{ g.details }}</div>{% endif %}
    </div>
  </li>
{% endfor %}
</ul>

<h2 id="awards">Honours &amp; Awards</h2>
<ul class="cv-list">
{% for a in site.data.cv.awards %}
  <li class="cv-entry">
    <div class="cv-entry__date">{{ a.year }}</div>
    <div class="cv-entry__body">
      <div class="cv-entry__title">{{ a.title }}</div>
      <div class="cv-entry__org">{{ a.org }}</div>
    </div>
  </li>
{% endfor %}
</ul>

<h2 id="talks">Invited Talks</h2>
<ul class="cv-list">
{% for t in site.data.cv.talks %}
  <li class="cv-entry">
    <div class="cv-entry__date">{{ t.date }}</div>
    <div class="cv-entry__body">
      <div class="cv-entry__title"><em>{{ t.title }}</em></div>
      <div class="cv-entry__org">{{ t.venue }}</div>
      {% if t.host %}<div class="cv-entry__details">Invited by {{ t.host }}</div>{% endif %}
    </div>
  </li>
{% endfor %}
</ul>

<h2 id="teaching">Teaching</h2>
<ul class="cv-list">
{% for t in site.data.cv.teaching %}
  <li class="cv-entry">
    <div class="cv-entry__date">{{ t.date }}</div>
    <div class="cv-entry__body">
      <div class="cv-entry__title">{{ t.role }}</div>
      <div class="cv-entry__org">{{ t.institution }}</div>
      {% if t.details %}<div class="cv-entry__details">{{ t.details }}</div>{% endif %}
    </div>
  </li>
{% endfor %}
</ul>

<h2 id="experience">Experience</h2>
<ul class="cv-list">
{% for x in site.data.cv.experience %}
  <li class="cv-entry cv-entry--nodate">
    <div class="cv-entry__body">
      <div class="cv-entry__title">{{ x.role }}</div>
      <div class="cv-entry__org">{{ x.org }}</div>
      {% if x.details %}<div class="cv-entry__details">{{ x.details }}</div>{% endif %}
    </div>
  </li>
{% endfor %}
</ul>

<h2 id="service">Professional Service</h2>
<ul class="cv-list">
{% for s in site.data.cv.service %}
  <li class="cv-entry">
    <div class="cv-entry__date">{{ s.label }}</div>
    <div class="cv-entry__body">
      <div class="cv-chips">
        {% for item in s.items %}<span class="cv-chip">{{ item | markdownify | remove: "<p>" | remove: "</p>" | strip }}</span>{% endfor %}
      </div>
    </div>
  </li>
{% endfor %}
</ul>

<h2 id="software">Selected Software</h2>
<ul class="cv-list">
{% for sw in site.data.cv.software %}
  <li class="cv-entry cv-entry--nodate">
    <div class="cv-entry__body">
      <div class="cv-entry__title"><a href="{{ sw.url }}"><i class="fa-brands fa-github" aria-hidden="true"></i> {{ sw.name }}</a></div>
      <div class="cv-entry__details">{{ sw.details }}</div>
    </div>
  </li>
{% endfor %}
</ul>
