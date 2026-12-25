---
layout: default
permalink: /Hypergeometric_Distribution
tags:
- probability
- probability-distributions
title: Hypergeometric Distribution
last_updated: 2026-12-25
---

## Hypergeometric Distribution

The hypergeometric distribution is the [probability](Probability) distribution of the number of successes in a sample drawn *without replacement* from a finite population. Unlike the [Binomial Distribution](Binomial_Distribution), the composition of the population changes with every draw, so the draws are not independent.

Suppose a batch of $N$ items contains $M$ standard items ($M < N$). From the batch, $n$ items are selected without replacement.

$X$ is a [random variable](Random_Variable) representing the number $m$ of standard items among the $n$ selected. Possible values of $X: 0, 1, ..., \min(M, n)$


The [probability](Probability) that $X = m$:
- The total number of outcomes is $C_N^n$
- The number of outcomes favorable to $X = m$:

$C_M^m \cdot C_{N - M}^{n - m}$

(the number of ways to select $m$ from $M$ multiplied by the number of ways to select the remaining non-standard items)


Thus,

$P(X = m) = \frac{C_M^m \cdot C_{N - M}^{n - m}}{C_N^n}$

This formula defines the *hypergeometric distribution*.

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
The cumulative distribution has no closed form and is computed by summing the probabilities above:
- $F(m) = P(X \leqslant m) = \sum_{i=0}^{m} \cfrac{C_M^i \cdot C_{N - M}^{n - i}}{C_N^n}$

{% include distribution-calculator.html type="hypergeometric" title="Hypergeometric Distribution Calculator" defaults='{"population":50,"successes":20,"draws":5,"x":3}' %}

### Example
Among 50 items, 20 are painted. Find the probability that out of 5 drawn items, 3 will be painted.

- $N = 50, M = 20, n = 5, m = 3$
- $P(X = 3) = \frac{C_{20}^3 \cdot C_{30}^2}{C_{50}^5} = 0.234$

## Relations
- when the population is large compared to the sample ($N \gg n$), drawing without replacement is almost the same as drawing with replacement, and the hypergeometric distribution is approximated by the [Binomial Distribution](Binomial_Distribution)
- with several categories of items instead of two, it generalizes to the multivariate hypergeometric distribution - the without-replacement analogue of the [Multinomial Distribution](Multinomial_Distribution)

### Hypergeometric vs Binomial

Both distributions count successes in $n$ draws, and both are discrete. Unlike the [Binomial Distribution](Binomial_Distribution), in the hypergeometric case the composition of the population changes with every draw, so the draws are not independent:

| | Hypergeometric | Binomial |
| --- | --- | --- |
| Drawing | without replacement, finite population | with replacement |
| Draws independent | no | yes |
| PMF | $P(X = m) = \dfrac{C_M^m \cdot C_{N - M}^{n - m}}{C_N^n}$ | $P_n(k) = C_n^k \, p^k q^{n - k}$ with $p = M / N$ |
| Mean | $n \cdot \dfrac{M}{N}$ | $np$ |

## See also
- [Binomial Distribution](Binomial_Distribution)
- [Multinomial Distribution](Multinomial_Distribution)
- [Geometric Distribution](Geometric_Distribution)

## Moments
- $\mathbb{E}[X] = n \cdot \cfrac{M}{N}$
- $\text{Var}(X) = n \cdot \cfrac{M}{N} \cdot \left(1 - \cfrac{M}{N}\right) \cdot \cfrac{N - n}{N - 1}$
- the last factor is the finite population correction: the [Binomial Distribution](Binomial_Distribution) does not have it, because binomial draws are independent
- example above ($N = 50, M = 20, n = 5$): $\mathbb{E}[X] = 5 \cdot 20 / 50 = 2$, $\text{Var}(X) = 5 \cdot 0.4 \cdot 0.6 \cdot 45 / 49 \approx 1.10$

## Sources
- Gmurman V.E., Probability Theory and Mathematical [Statistics](Statistics) -- 9th edition. Moscow: Vyssh. shk., 2003.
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
