---
layout: default
permalink: /Categorical_Distribution
tags:
- probability
- probability-distributions
title: Categorical Distribution
last_updated: 2026-12-25
---
## Categorical Distribution

| | |
| --- | --- |
| **Definition** | The distribution of a single draw that falls into one of $k$ categories, category $i$ with probability $p_i$ |
| **Parameters** | $p = (p_1, \dots, p_k)$ with $p_i \geqslant 0$ and $\sum_{i=1}^{k} p_i = 1$ |
| **Support** | one of the categories $1, \dots, k$ |
| **PMF** | $P(X = i) = p_i$ |
| **Mean** | for the one-hot vector, $E[X] = (p_1, \dots, p_k)$ |
| **Variance** | for the indicator of category $i$, $\text{Var}(X_i) = p_i (1 - p_i)$ |

- discrete distribution with a finite number of outcomes
- one trial only: it is the [Multinomial Distribution](Multinomial_Distribution) with $n = 1$
- the outcome is often written as a one-hot vector: all zeros and one 1

The categorical distribution is a discrete probability distribution that describes a single experiment with $k$ possible outcomes, where outcome $i$ happens with probability $p_i$. It is the generalization of the [Bernoulli Distribution](Bernoulli_Distribution) from two outcomes to $k$ outcomes. Examples: one roll of a die, the class of one object in classification, the next word from a fixed vocabulary.

Probability mass function:
- $P(X = i) = p_i$ for $i = 1, \dots, k$
- in the one-hot form, $P(\mathbf{x}) = \prod_{i=1}^{k} p_i^{x_i}$, where $\mathbf{x}$ has one component equal to 1 and the rest equal to 0

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
There is no scalar CDF: the categories have no natural order, so the probabilities are given directly by the vector $p$. If the categories are numbered, the cumulative sums $p_1$, $p_1 + p_2$, $\dots$ can still be formed, but they depend on the numbering.

### Moments
The categories themselves are labels, so the moments are stated for the one-hot vector:
- $E[X_i] = p_i$, so $E[X] = (p_1, \dots, p_k)$
- $\text{Var}(X_i) = p_i (1 - p_i)$
- $\text{Cov}(X_i, X_j) = -p_i p_j$ for $i \ne j$: if the draw falls into category $i$, it cannot fall into category $j$

How the moments are computed:
- write the outcome as a one-hot vector $(X_1, \dots, X_k)$: $X_i = 1$ if category $i$ came out, and $X_i = 0$ otherwise
- $P(X_i = 1) = p_i$, the same construction as on the [Binomial Distribution](Binomial_Distribution) page
- thus $E[X_i] = p_i$ and $\text{Var}(X_i) = p_i (1 - p_i)$
- for $p = (0.5, 0.3, 0.2)$: the variances are $0.25$, $0.21$ and $0.16$

{% include distribution-calculator.html type="categorical" title="Categorical Distribution Calculator" defaults='{"probabilities":"0.5, 0.3, 0.2","x":1}' %}

### Example
Take $k = 3$ categories with $p = (0.5, 0.3, 0.2)$.
- $P(X = \text{category } 1) = 0.5$, $P(X = \text{category } 2) = 0.3$, $P(X = \text{category } 3) = 0.2$
- $E[X] = (0.5, 0.3, 0.2)$ for the one-hot vector
- the variances of the three indicators are $0.5 \cdot 0.5 = 0.25$, $0.3 \cdot 0.7 = 0.21$ and $0.2 \cdot 0.8 = 0.16$

## Relations
- with more than two outcomes the [Bernoulli Distribution](Bernoulli_Distribution) generalizes to the categorical distribution, whose counts over $n$ trials follow the [Multinomial Distribution](Multinomial_Distribution)
- it is the [Multinomial Distribution](Multinomial_Distribution) with $n = 1$
- for $k = 2$ it is the [Bernoulli Distribution](Bernoulli_Distribution)

## See Also
- [Bernoulli Distribution](Bernoulli_Distribution)
- [Multinomial Distribution](Multinomial_Distribution)
- [Binomial Distribution](Binomial_Distribution)
- [random variable](Random_Variable)
