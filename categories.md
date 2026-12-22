---
layout: default
title: Categories
permalink: /categories/
---

# Browse by Category

The wiki's articles are grouped into the categories below. Each category
hub lists every article in its topics; you can also browse the
[complete list of all articles]({{ '/index.php/' | relative_url }}).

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
