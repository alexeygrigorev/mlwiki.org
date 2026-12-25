---
layout: default
title: Home
---

# Welcome to ML Wiki

This is a comprehensive wiki covering machine learning concepts, algorithms, and resources.

<div class="featured-section">
  <h2>Featured Articles</h2>
  <p>Explore these essential topics to get started with machine learning and statistics:</p>
  <ul>
    <li><a href="{{ '/Central_Limit_Theorem' | relative_url }}">Central Limit Theorem</a></li>
    <li><a href="{{ '/Agglomerative_Clustering' | relative_url }}">Agglomerative Clustering</a></li>
    <li><a href="{{ '/Binomial_Distribution' | relative_url }}">Binomial Distribution</a></li>
    <li><a href="{{ '/Standard_Error' | relative_url }}">Standard Error</a></li>
  </ul>
</div>

## Browse by Category

Every article in the wiki belongs to one of these categories. Each
category page lists all of its articles, grouped by topic.

<div class="category-grid">
{% for pair in site.data.categories %}
  {% assign slug = pair[0] %}
  {% assign category = pair[1] %}
  {% assign article_count = 0 %}
  {% for post in site.pages %}
    {% if post.path contains 'index.php/' and post.path contains '.md' and post.title and post.title != "" %}
      {% assign in_category = false %}
      {% for t in post.tags %}
        {% if category.tags contains t %}{% assign in_category = true %}{% break %}{% endif %}
      {% endfor %}
      {% if in_category %}{% assign article_count = article_count | plus: 1 %}{% endif %}
    {% endif %}
  {% endfor %}
  <div class="category-card">
    <h3><a href="{{ '/category/' | append: slug | append: '.html' | relative_url }}">{{ category.title }}</a></h3>
    <p>{{ category.description }}</p>
    <p><a href="{{ '/category/' | append: slug | append: '.html' | relative_url }}">{{ article_count }} articles &rarr;</a></p>
  </div>
{% endfor %}
</div>

See also the **[Categories overview]({{ '/categories/' | relative_url }})**.

## All Articles

Browse the complete collection of articles: **[View All Articles]({{ '/All_Articles' | relative_url }})**
