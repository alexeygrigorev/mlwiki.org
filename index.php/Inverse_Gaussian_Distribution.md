---
layout: default
permalink: /Inverse_Gaussian_Distribution
tags:
- probability
- probability-distributions
title: Inverse Gaussian Distribution
last_updated: 2026-12-25
---
## Inverse Gaussian Distribution

| | |
| --- | --- |
| **Definition** | The distribution of the time a Brownian motion with positive drift needs to first reach a fixed level |
| **Parameters** | $\mu > 0$, the mean; $\lambda > 0$, the shape |
| **Support** | $x \in (0, \infty)$ |
| **PDF** | $f(x) = \sqrt{\dfrac{\lambda}{2 \pi x^3}} \exp \left( -\dfrac{\lambda (x - \mu)^2}{2 \mu^2 x} \right)$ for $x > 0$ |
| **Mean** | $E[X] = \mu$ |
| **Variance** | $\text{Var}(X) = \dfrac{\mu^3}{\lambda}$ |

- continuous distribution on the positive numbers
- always right-skewed
- also called the Wald distribution

The inverse Gaussian distribution is a continuous probability distribution for positive [random variable](Random_Variable)s. It first appeared as the distribution of the time a Brownian motion with drift needs to hit a fixed level for the first time. It is used for positive, right-skewed data, for example lifetimes and response times.

[Probability density function](Distribution_Function):
- $f(x) = \sqrt{\dfrac{\lambda}{2 \pi x^3}} \exp \left( -\dfrac{\lambda (x - \mu)^2}{2 \mu^2 x} \right)$ for $x > 0$
- at $x = \mu$ the exponent is 0, so $f(\mu) = \sqrt{\dfrac{\lambda}{2 \pi \mu^3}}$
- larger $\lambda$ makes the distribution more concentrated around $\mu$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = \Phi \left( \sqrt{\dfrac{\lambda}{x}} \left( \dfrac{x}{\mu} - 1 \right) \right) + e^{2 \lambda / \mu} \, \Phi \left( -\sqrt{\dfrac{\lambda}{x}} \left( \dfrac{x}{\mu} + 1 \right) \right)$
- here $\Phi$ is the [Cumulative Distribution Function](Cumulative_Distribution_Function) of the standard [Normal Distribution](Normal_Distribution)

### Moments
- $E[X] = \mu$
- $\text{Var}(X) = \dfrac{\mu^3}{\lambda}$
- the variance grows with the cube of the mean: with $\lambda$ fixed, doubling the mean makes the variance 8 times larger

Compute $f(1)$ for $\mu = 1$, $\lambda = 2$ step by step:
- $f(x) = \sqrt{\dfrac{\lambda}{2 \pi x^3}} \exp\left(-\dfrac{\lambda (x - \mu)^2}{2 \mu^2 x}\right)$
- at $x = 1 = \mu$ the exponent is $0$
- thus $f(1) = \sqrt{\dfrac{2}{2 \pi}} = \dfrac{1}{\sqrt{\pi}} \approx 0.564$

{% include distribution-calculator.html type="inverseGaussian" title="Inverse Gaussian Distribution Calculator" defaults='{"mu":1,"lambda":2,"x":1}' %}

### Example
Take $\mu = 1$ and $\lambda = 2$.
- $f(1) = \sqrt{\dfrac{2}{2 \pi}} = \sqrt{\dfrac{1}{\pi}} \approx 0.564$
- $F(1) \approx 0.628$
- $F(0.5) \approx 0.232$
- $E[X] = 1$ and $\text{Var}(X) = \dfrac{1}{2} = 0.5$

So about 63% of the values are below the mean 1, and about 23% are below 0.5: the distribution is skewed to the right, with a long tail of large values.

## Relations
- it is the distribution of the first hitting time of a level by a Brownian motion with positive drift
- its CDF is written with the CDF of the standard [Normal Distribution](Normal_Distribution)
- for large $\lambda$ (with $\mu$ fixed) it is close to a normal distribution with mean $\mu$ and variance $\dfrac{\mu^3}{\lambda}$
- the sum of independent inverse Gaussian variables with the same value of $\dfrac{\mu^2}{\lambda}$ is also inverse Gaussian

## See Also
- [Normal Distribution](Normal_Distribution)
- [random variable](Random_Variable)
- [Cumulative Distribution Function](Cumulative_Distribution_Function)
