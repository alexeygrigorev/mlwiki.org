---
layout: default
permalink: /Function_Spaces
tags:
- calculus
- linear-algebra
title: Function Spaces
description: "A function space is a vector space whose elements are functions: examples, inner products on functions, and why function spaces matter in machine learning."
last_updated: 2026-09-23
---

## Function Spaces
A function space is a [vector space](Vector_Spaces) where "vectors" are functions


Properties:
- functions are not just $n$ points like vectors, but they are the entire continuum 
- this is a vector space, but "vectors" are functions: they have [inner product](Dot_Product) with $\int$ instead of $\sum$, and they also have [orthogonality](Orthogonality)
- [Inner Product](Inner_Product): $\langle f, g \rangle = \int\limits_{-\infty}^{\infty} f(x) \, g(x) \, dx$
- [Orthogonal Functions](Orthogonal_Functions): if the inner product of $f$ and $g$ is 0 then $f$ and $g$ are orthogonal
- this is an inner product for functions: we multiply the values for every $x$ and sum them using integral 


## See Also

- [Vector Spaces](Vector_Spaces)
- [Function](Function)
- [Orthogonal Functions](Orthogonal_Functions)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
<div class="mlwiki-newsletter">
  <h2>DataTalks.Club Weekly</h2>
  <p>Every Monday, DataTalks.Club sends a weekly email to 155,000+ subscribers with the week's upcoming live events, free course launches, new articles, podcast episodes, and community news. You can subscribe here and unsubscribe at any time.</p>
  <form class="mlwiki-newsletter-form" data-mlwiki-newsletter-form method="post" action="https://relay.datatalks.club/api/public/lists/dtc-newsletter/subscribe">
    <input type="email" name="email" required placeholder="you@example.com" autocomplete="email" aria-label="Email">
    <input type="text" name="company" tabindex="-1" autocomplete="off" class="mlwiki-newsletter-hp" aria-hidden="true">
    <button type="submit">Subscribe</button>
  </form>
  <p class="mlwiki-newsletter-status" data-mlwiki-newsletter-status role="status" hidden></p>
</div>
<script src="{{ '/assets/js/newsletter-signup.js' | relative_url }}" defer></script>
