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

Moments:
- $\mu = \mathbb{E}[X] = p$
- $\text{Var}(X) = p \cdot (1 - p)$, so $\sigma = \sqrt{p \cdot (1 - p)}$

Example: a landing page converts with probability $p = 0.02$. For one visitor, $P(\text{conversion}) = 0.02$, $\mathbb{E}[X] = 0.02$ and $\sigma = \sqrt{0.02 \cdot 0.98} = 0.14$.

- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)
