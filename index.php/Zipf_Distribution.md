---
layout: default
permalink: /Zipf_Distribution
tags:
- probability
- probability-distributions
title: Zipf Distribution
last_updated: 2026-12-25
---
## Zipf Distribution

| | |
| --- | --- |
| **Definition** | The distribution of the rank $k$ of an element, where the probability of rank $k$ falls as a power of $k$ |
| **Parameters** | $s > 1$, the exponent |
| **Support** | $k \in \{1, 2, 3, \dots\}$ |
| **PMF** | $P(X = k) = \dfrac{1}{\zeta(s)} \cdot \dfrac{1}{k^s}$ |
| **Mean** | $E[X] = \dfrac{\zeta(s - 1)}{\zeta(s)}$ for $s > 2$; does not exist for $s \leqslant 2$ |
| **Variance** | $\text{Var}(X) = \dfrac{\zeta(s - 2)}{\zeta(s)} - \left( \dfrac{\zeta(s - 1)}{\zeta(s)} \right)^2$ for $s > 3$; does not exist for $s \leqslant 3$ |

- discrete distribution on the positive integers
- heavy tail: the first few ranks take most of the probability
- also called the zeta distribution

The Zipf distribution is a discrete probability distribution on the ranks $1, 2, 3, \dots$ of elements sorted by frequency. The element of rank $k$ gets probability proportional to $1 / k^s$, so the most frequent element is much more frequent than the rest. It is named after George Kingsley Zipf, who observed this pattern in word frequencies of natural language.

Probability mass function:
- $P(X = k) = \dfrac{1}{k^s \, \zeta(s)}$ for $k = 1, 2, \dots$
- $\zeta(s) = \sum_{k=1}^{\infty} \dfrac{1}{k^s}$ is the Riemann zeta function, and this sum converges only for $s > 1$
- with a finite number of elements $N$, the normalizing constant is the generalized harmonic number $H_{N,s} = \sum_{k=1}^{N} \dfrac{1}{k^s}$ instead of $\zeta(s)$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(k) = P(X \leqslant k) = \dfrac{H_{k,s}}{\zeta(s)}$, where $H_{k,s} = \sum_{i=1}^{k} \dfrac{1}{i^s}$
- there is no shorter closed form, so in practice it is computed from this sum

### Moments
- $E[X] = \dfrac{\zeta(s - 1)}{\zeta(s)}$, finite only for $s > 2$
- $\text{Var}(X) = \dfrac{\zeta(s - 2)}{\zeta(s)} - \left( \dfrac{\zeta(s - 1)}{\zeta(s)} \right)^2$, finite only for $s > 3$
- for $1 < s \leqslant 2$ even the mean is infinite: the tail is too heavy

Compute $P(X = 1)$ for $s = 2$ step by step:
- the constant is $\zeta(2) = \sum_{k = 1}^{\infty} \dfrac{1}{k^2} = \dfrac{\pi^2}{6} \approx 1.645$
- $P(X = 1) = \dfrac{1}{\zeta(2)} = \dfrac{6}{\pi^2} \approx 0.608$
- the other values follow from it: $P(X = k) = \dfrac{P(X = 1)}{k^2}$, so $P(X = 2) \approx 0.152$ and $P(X = 3) \approx 0.0675$

<!-- calculator pending component: type=zipf is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $s = 2$. Then $\zeta(2) = \dfrac{\pi^2}{6} \approx 1.645$, and
- $P(X = 1) = \dfrac{1}{1.645} \approx 0.608$
- $P(X = 2) = \dfrac{1}{4 \cdot 1.645} \approx 0.152$
- $P(X = 3) = \dfrac{1}{9 \cdot 1.645} \approx 0.0675$

So the most frequent element alone takes about 61% of all occurrences, the second one about 15%, and the third one about 7%. For $s = 2$ the mean does not exist.

## Relations
- it is a power law distribution: the probability falls as a power of the rank, not exponentially
- it is the discrete analogue of the Pareto distribution, and is sometimes called the discrete Pareto distribution
- the Zipf-Mandelbrot law generalizes it by shifting the rank: the probability is proportional to $1 / (k + q)^s$
- word frequencies in natural language follow it approximately, which is why it comes up in [Statistical Language Models](Statistical_Language_Models)

## See Also
- [random variable](Random_Variable)
- [Cumulative Distribution Function](Cumulative_Distribution_Function)
