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


## Form
A function space is specified by:
- a domain: $[a, b]$ or the whole line
- a class of functions on it: all functions, continuous functions, polynomials of degree at most $n$

Operations are pointwise:
- $(f + g)(x) = f(x) + g(x)$
- $(c f)(x) = c f(x)$

Zero element: $f(x) = 0$ for all $x$

Norm from the inner product: $\|f\| = \sqrt{\langle f, f \rangle}$


## Worked Example
Take $f(x) = \sin x$ and $g(x) = \cos x$ on $[0, 2\pi]$
- $\langle f, g \rangle = \int\limits_0^{2\pi} \sin x \, \cos x \, dx = \Big[ 0.5 (\sin x)^2 \Big]_0^{2\pi} = 0 - 0 = 0$
- so $\sin x$ and $\cos x$ are orthogonal

Take $f(x) = \sin x$ and $h(x) = \sin 2x$ on the same interval
- $\langle f, h \rangle = \int\limits_0^{2\pi} \sin x \, \sin 2x \, dx = 0$
- so $\sin x$ and $\sin 2x$ are orthogonal as well

Not orthogonal: $f(x) = x$, $g(x) = x^2$ on $[0, 1]$
- $\langle f, g \rangle = \int\limits_0^1 x^3 \, dx = \frac{1}{4}$, not 0
- so $x$ and $x^2$ are not orthogonal on $[0, 1]$
- $\|f\|^2 = \int\limits_0^1 x^2 \, dx = \frac{1}{3}$; $\|g\|^2 = \int\limits_0^1 x^4 \, dx = \frac{1}{5}$


## Expanding a Function in an Orthogonal Basis
Coefficients of an expansion:
- $f = a_0 + a_1 \cos x + b_1 \sin x + a_2 \cos 2x + b_2 \sin 2x + \ ...$
- multiply by $\cos x$, integrate over $[0, 2\pi]$
- orthogonality: all cross terms are 0; only $a_1 \langle \cos x, \cos x \rangle = a_1 \pi$ survives
- $a_1 = \frac{1}{\pi} \langle f, \cos x \rangle$
- in general, for a basis function $e$: coefficient $= \langle f, e \rangle / \langle e, e \rangle$



{% include linear-algebra-explorer.html title="Function Inner Product Explorer" example="the sine and cosine inner products on [0, 2π]" %}

## Applications
- [Fourier series](Fourier_Transformation): expand a periodic function in the trig basis $1, \cos x, \sin x, \cos 2x, \sin 2x, \ ...$
- approximation: replace $f$ by a combination of a few basis functions; the least-squares choice of coefficients minimizes the integral of the squared error over the interval
- orthogonal bases turn expansion into independent coefficient computations: each coefficient is one inner product


## See Also

- [Vector Spaces](Vector_Spaces)
- [Function](Function)
- [Orthogonal Functions](Orthogonal_Functions)
- [Fourier Transformation](Fourier_Transformation)
- [Basis (Linear Algebra)](Basis_(Linear_Algebra))

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
<div class="mlwiki-newsletter">
  <h2>DataTalks.Club Weekly</h2>
  <p>This page covers one concept. Our courses and events go deeper into it. Every Monday we send the week's free ML and AI courses, live workshops, new articles and podcast episodes to 155,000+ subscribers. Subscribe here, unsubscribe at any time.</p>
  <form class="mlwiki-newsletter-form" data-mlwiki-newsletter-form method="post" action="https://relay.datatalks.club/api/public/lists/dtc-newsletter/subscribe">
    <input type="email" name="email" required placeholder="you@example.com" autocomplete="email" aria-label="Email">
    <input type="text" name="company" tabindex="-1" autocomplete="off" class="mlwiki-newsletter-hp" aria-hidden="true">
    <button type="submit">Subscribe</button>
  </form>
  <p class="mlwiki-newsletter-status" data-mlwiki-newsletter-status role="status" hidden></p>
</div>
<script src="{{ '/assets/js/newsletter-signup.js' | relative_url }}" defer></script>
