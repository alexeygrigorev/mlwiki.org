---
layout: default
permalink: /Bernoulli_Distribution
tags:
- statistics
- probability
- distributions
title: Bernoulli Distribution
---

## Bernoulli Distribution
The Bernoulli distribution is a discrete [Distribution](Distribution) of a [Random Variable](Random_Variable) that takes the value $1$ ("success") with probability $p$ and the value $0$ ("failure") with probability $1 - p$. It describes a single experiment with only two possible outcomes -- a *Bernoulli trial*: one coin flip, one rolled die checked for a six, whether one visitor clicks an ad or not.

Probability mass function:
- $P(X = 1) = p$
- $P(X = 0) = 1 - p$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = 0$ for $x < 0$
- $F(x) = 1 - p$ for $0 \leqslant x < 1$
- $F(x) = 1$ for $x \geqslant 1$

Moments:
- $\mu = \mathbb{E}[X] = p$
- $\text{Var}(X) = p \cdot (1 - p)$, so $\sigma = \sqrt{p \cdot (1 - p)}$

Example: a landing page converts with probability $p = 0.02$. For one visitor, $P(\text{conversion}) = 0.02$, $\mathbb{E}[X] = 0.02$ and $\sigma = \sqrt{0.02 \cdot 0.98} = 0.14$.

- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)

{% include distribution-calculator.html type="bernoulli" title="Bernoulli Distribution Calculator" defaults='{"p":0.02,"x":1}' %}

## Relations
- it is the [Binomial Distribution](Binomial_Distribution) with $n = 1$: a single Bernoulli trial
- the sum of $n$ independent Bernoulli variables with the same $p$ follows the [Binomial Distribution](Binomial_Distribution)
- with more than two outcomes it generalizes to the categorical distribution, whose counts over $n$ trials follow the [Multinomial Distribution](Multinomial_Distribution)

### Bernoulli vs Binomial

The Bernoulli distribution is the [Binomial Distribution](Binomial_Distribution) with $n = 1$: one trial instead of $n$. Side by side:

| | Bernoulli | Binomial |
| --- | --- | --- |
| Trials | one trial | $n$ independent trials |
| Counts | success or failure of the single trial | the number of successes in $n$ trials |
| Values | $0$ or $1$ | $0, 1, \dots, n$ |
| PMF | $P(X = 1) = p$, $P(X = 0) = 1 - p$ | $P_n(k) = C_n^k \, p^k q^{n - k}$, where $q = 1 - p$ |
| Mean | $p$ | $np$ |
| Variance | $p(1 - p)$ | $np(1 - p)$ |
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
