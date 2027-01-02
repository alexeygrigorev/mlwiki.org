---
layout: default
permalink: /Reading_List_Probability_and_Statistics
tags:
- probability-and-statistics
title: "Reading List: Probability & Statistics"
description: "A first probability and statistics reading path on ML Wiki: the Bernoulli, geometric, hypergeometric, multinomial and exponential distributions, and point estimates."
last_updated: 2026-12-28
published: false
---

## Reading List: Probability & Statistics

This reading path runs through the wiki's distribution articles. The first distribution covers one trial with two outcomes, and the distributions that follow build on that trial. It ends with estimating a parameter from data.

1. [Bernoulli Distribution](Bernoulli_Distribution) describes one trial with two outcomes: $P(X = 1) = p$ and $P(X = 0) = 1 - p$, with mean $p$ and variance $pq$. The other distributions in this list come from this trial.
2. [Geometric Distribution](Geometric_Distribution) describes the trials until the first success: $P(X = k) = q^{k - 1} p$, with a worked example.
3. [Hypergeometric Distribution](Hypergeometric_Distribution) describes the successes in a sample drawn without replacement from a finite population.
4. [Multinomial Distribution](Multinomial_Distribution) counts the outcomes across several categories: the multi-category form of the binomial distribution.
5. [Exponential Distribution](Exponential_Distribution) is the continuous waiting-time distribution: its density and the mean waiting time $1/\lambda$.
6. [Point Estimate](Point_Estimate) uses a single value as an estimate of a parameter, and shows what makes one estimate better than another: unbiased, with smaller variance.

Two articles continue from here: [Bayes Theorem](Bayes_Theorem) and [Hypothesis Testing](Hypothesis_Testing). The first path in this series is the [Linear Algebra reading list](Reading_List_Linear_Algebra).
