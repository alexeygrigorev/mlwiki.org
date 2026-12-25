---
layout: default
permalink: /Laplace_Distribution
tags:
- probability
- probability-distributions
title: Laplace Distribution
last_updated: 2026-12-25
---
## Laplace Distribution

This page is about the distribution. It is not the [Laplace Rule](Laplace_Rule), the rule of succession and decision rule that shares the name.

| | |
| --- | --- |
| **Definition** | Two exponential distributions joined back to back at $\mu$: a symmetric distribution with a sharp peak at $\mu$ and exponential tails |
| **Parameters** | $\mu$, location (real); $b > 0$, scale (real) |
| **Support** | $x \in (-\infty, \infty)$ |
| **PDF** | $f(x) = \dfrac{1}{2b} \exp \left( -\dfrac{\vert x - \mu\vert}{b} \right)$ |
| **Mean** | $E[X] = \mu$ |
| **Variance** | $\text{Var}(X) = 2b^2$ |

The Laplace distribution is also called the double exponential distribution. On each side of $\mu$ the density is an [Exponential Distribution](Exponential_Distribution), so the tails are heavier than the normal tails but lighter than the Cauchy tails. The peak at $\mu$ is sharp: the density is not smooth there.

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{1}{2b} \exp \left( -\dfrac{\vert x - \mu\vert}{b} \right)$
- the height at the peak is $f(\mu) = \dfrac{1}{2b}$
- the density is symmetric around $\mu$
- $b$ is the mean absolute deviation from $\mu$: on average, values are $b$ away from the center
- with $\mu = 0$ and $b = 1$, the positive half is exactly an [Exponential Distribution](Exponential_Distribution) scaled by $1/2$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = \dfrac{1}{2} \exp \left( \dfrac{x - \mu}{b} \right)$ for $x \leqslant \mu$
- $F(x) = 1 - \dfrac{1}{2} \exp \left( -\dfrac{x - \mu}{b} \right)$ for $x \geqslant \mu$
- so $F(\mu) = \dfrac{1}{2}$, as it should be for a symmetric distribution

### Moments
- $E[X] = \mu$
- $\text{Var}(X) = 2b^2$, so the standard deviation is $b \sqrt{2}$
- mean, median and mode are all equal to $\mu$
- the excess kurtosis is 3, for every $b$: the tails are heavier than the normal tails

Compute $P(\vert X\vert \leqslant 1)$ for $\mu = 0$, $b = 1$ step by step:
- by symmetry it is $1 - 2 P(X > 1)$
- the right tail is exponential: $P(X > 1) = \dfrac{1}{2} e^{-1}$
- thus $P(\vert X\vert \leqslant 1) = 1 - e^{-1} \approx 0.632$

{% include distribution-calculator.html type="laplace" title="Laplace Distribution Calculator" defaults='{"mu":0,"b":1,"x":1}' %}

### Example
Take $\mu = 0$ and $b = 1$. The density at the center is $f(0) = 0.5$. The probability of falling within one unit of the center is $P(\vert X\vert \leqslant 1) = 1 - e^{-1} \approx 0.632$. The mean is $E[X] = 0$ and the variance is $\text{Var}(X) = 2$. By symmetry, $F(1) = 1 - \dfrac{1}{2} e^{-1} \approx 0.816$.

## Relations
- the difference of two independent [Exponential Distribution](Exponential_Distribution) variables with the same scale $b$ follows the Laplace distribution with that $b$
- $\vert X - \mu\vert$ follows the [Exponential Distribution](Exponential_Distribution) with mean $b$
- Laplace noise is the noise added by the Laplace mechanism in differential privacy, with $b$ set by the sensitivity of the query and the privacy budget
- like the [Normal Distribution](Normal_Distribution) it is symmetric, but the peak is sharp and the tails are exponential, not Gaussian

## See Also
- [Exponential Distribution](Exponential_Distribution)
- [Normal Distribution](Normal_Distribution)
- [Laplace Rule](Laplace_Rule)
