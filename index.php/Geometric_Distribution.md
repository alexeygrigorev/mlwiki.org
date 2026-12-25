---
layout: default
permalink: /Geometric_Distribution
tags:
- distributions
- probability
title: Geometric Distribution
description: "The geometric distribution gives the number of trials needed for the first success in independent Bernoulli trials with probability p: formula, mean, variance, and examples."
last_updated: 2026-12-25
---
## Geometric Distribution
The geometric distribution is the [distribution](Distribution) of the number of trials needed to get the first success in a sequence of independent Bernoulli trials with success [probability](Probability) $p$.

Run a series of trials where the probability of the event $A$ is $p$, so the probability of not seeing $A$ is $q = 1 - p$, and let the [random variable](Random_Variable) $X$ be the number of the trial on which $A$ first occurs. Then
- $P(X = k) = q^{k - 1} p$ for $k = 1, 2, \dots$ — $k - 1$ failures, then a success

Example: roll a die until the first 1 appears, $p = 1/6$. The probability that it takes exactly three rolls is $P(X = 3) = (5/6)^2 \cdot (1/6) = 25/216 \approx 0.116$.



Typical questions:
- How long should we flip a coin until we get head?
- How many times we roll a dice until we get 1?


## [Cumulative Distribution Function](Cumulative_Distribution_Function)
Suppose the event did not occur in the $(k-1)$-th trial, but occurred in the $k$-th trial. Then by the [multiplication theorem for independent events](Chain_and_Sum_Rules_in_Probability#multiplication-theorem-of-probabilities) we have the following [distribution function](Distribution_Function):

$P(X = k) = q^{k - 1} p$

Thus, for each $k = 0, 1, 2, ...$ we obtain a geometric progression, where $p$ is the first term and $q$ is the common ratio:

$p, qp, q^2 p, ..., q^{k - 1} p, ...$

## Moments
- $E[X] = \cfrac{1}{p}$
- $\text{Var}[X] = \cfrac{q}{p^2}$

{% include distribution-calculator.html type="geometric" title="Geometric Distribution Calculator" defaults='{"p":0.166667,"x":3}' %}

## Relations

### Geometric vs Exponential

The continuous counterpart of the geometric distribution is the [Exponential Distribution](Exponential_Distribution): the geometric distribution counts the trials until the first success, the exponential distribution measures the waiting time until the first event.

| | Geometric | Exponential |
| --- | --- | --- |
| Type | discrete | continuous |
| Measures | the number of trials until the first success | the time until the first event |
| Values | $k = 1, 2, \dots$ | $x \geqslant 0$ |
| Formula | $P(X = k) = q^{k - 1} p$ | $f(x) = \lambda e^{-\lambda x}$ |
| Mean | $1 / p$ | $1 / \lambda$ |
| Memoryless | yes: the only memoryless discrete distribution | yes: the only memoryless continuous distribution |


## Relations
- [Negative Binomial Distribution](Negative_Binomial_Distribution): the [Geometric Distribution](Geometric_Distribution) is its special case with $k = 1$: the first success instead of the $k$-th
- [Negative Binomial Distribution](Negative_Binomial_Distribution): it is the distribution of the sum of $k$ independent [Geometric Distribution](Geometric_Distribution) variables with the same $p$
- [Exponential Distribution](Exponential_Distribution): the [Geometric Distribution](Geometric_Distribution) is its discrete analogue: it counts the trials until the first event, the exponential distribution measures the time until it

## See Also
- [Hypergeometric Distribution](Hypergeometric_Distribution)
- [Negative Binomial Distribution](Negative_Binomial_Distribution) - general case of Geometric distribution

## Sources
- Gmurman V.E., Probability Theory and Mathematical [Statistics](Statistics) -- 9th edition. Moscow: Vyssh. shk., 2003.
- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)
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
