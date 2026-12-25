---
layout: default
permalink: /Multinomial_Distribution
tags:
- distributions
title: Multinomial Distribution
last_updated: 2026-12-25
---

## Multinomial Distribution
The multinomial distribution is a generalization of the [Binomial Distribution](Binomial_Distribution): it describes the counts of outcomes when an experiment with $k$ possible outcomes is repeated $n$ times, independently and under the same conditions.

In each trial, outcome $i$ occurs with probability $p_i$, where $\sum_i p_i = 1$. Let $X_i$ be the number of trials that end with outcome $i$, so $\sum_i X_i = n$. Then

$P(X_1 = x_1, \ldots, X_k = x_k) = \cfrac{n!}{x_1! \cdots x_k!} \cdot p_1^{x_1} \cdots p_k^{x_k}$

- $\mathbb{E}[X_i] = n \cdot p_i$
- $\text{Var}(X_i) = n \cdot p_i \cdot (1 - p_i)$

Example: roll a fair die 10 times. The probability of getting exactly two 6s, three 5s and five other outcomes is $\cfrac{10!}{2! \cdot 3! \cdot 5!} \cdot \left( \cfrac{1}{6} \right)^2 \cdot \left( \cfrac{1}{6} \right)^3 \cdot \left( \cfrac{5}{6} \right)^5 = 2520 \cdot \cfrac{1}{7776} \cdot 0.402 \approx 0.13$.

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
There is no closed form: the cumulative distribution is the sum of the probability mass function over all count vectors that do not exceed the given one,
- $F(x_1, \ldots, x_k) = P(X_1 \leqslant x_1, \ldots, X_k \leqslant x_k) = \sum_{y_1 \leqslant x_1} \cdots \sum_{y_k \leqslant x_k} P(X_1 = y_1, \ldots, X_k = y_k)$, where the counts $y_i$ sum to $n$
- in practice the marginal cumulative distributions are used instead: each single count $X_i$ follows a [Binomial Distribution](Binomial_Distribution)

{% include distribution-calculator.html type="multinomial" title="Multinomial Distribution Calculator" defaults='{"n":10,"probabilities":"0.166667, 0.166667, 0.666666","counts":"2, 3, 5"}' %}

## Maximum Likelihood Estimator
- consider log likelihood function: $\log P(D \mid \theta) = \sum_{w \in V} c(w, D) \, \log P(w \mid \theta)$ 
- we want to maximize it s.t. $P(w \mid \theta)$ is a Probability Distribution i.e. $\sum_{w \in V} P(w \mid \theta) = 1$
- use Lagrange Multipliers to convert this constrained [optimization](Optimization) problem into an unconstrained one
- so let $L(\theta, \lambda) = \log P(D \mid \theta) + \lambda \left(1 - \sum P(w \mid \theta) \right) = \sum_{w \in V} c(w, D) \, \log P(w \mid \theta) + \lambda \left(1 - \sum P(w \mid \theta) \right)$ 
- by solving it, we get $P(w \mid \hat \theta) = \cfrac{c(w, D)}{\sum_{w' \in V} c(w', D)}$

## Relations
- it is the generalization of the [Binomial Distribution](Binomial_Distribution): the binomial distribution is its case with $k = 2$ outcomes
- each single count is binomial: $X_i$ follows a [Binomial Distribution](Binomial_Distribution) with parameters $n$ and $p_i$
- it also arises from independent Poisson variables: conditioned on their total count, their values follow the multinomial distribution

## Sources
- Zhai, ChengXiang. "[Statistical language models](Statistical_Language_Models) for [information retrieval](Information_Retrieval)." 2008.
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
