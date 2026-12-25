---
layout: default
permalink: /Gamma_Distribution
tags:
- probability
- probability-distributions
title: Gamma Distribution
last_updated: 2026-12-25
---
## Gamma Distribution

| | |
| --- | --- |
| **Definition** | The distribution of the waiting time until the $k$-th event of a Poisson process, for a general positive shape $k$ |
| **Parameters** | $k > 0$ shape, $\theta > 0$ scale |
| **Support** | $x \in [0, \infty)$ |
| **PDF** | $f(x) = \dfrac{x^{k - 1} e^{-x / \theta}}{\Gamma(k) \theta^k}$ for $x > 0$ |
| **Mean** | $E[X] = k \theta$ |
| **Variance** | $\text{Var}(X) = k \theta^2$ |

The gamma distribution is a two-parameter family of continuous distributions on positive values. It is used for waiting times and for sums of exponential variables. The shape $k$ controls the form of the density, and the scale $\theta$ stretches it.

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{x^{k - 1} e^{-x / \theta}}{\Gamma(k) \theta^k}$ for $x > 0$, and $0$ otherwise
- $\Gamma(k)$ is the gamma function, with $\Gamma(k) = (k - 1)!$ for integer $k$
- for $k < 1$ the density falls from infinity at $0$, for $k = 1$ it is exponential, for $k > 1$ it has one peak and a right tail
- with rate $\beta = 1 / \theta$ the same density is written as $f(x) = \dfrac{\beta^k x^{k - 1} e^{-\beta x}}{\Gamma(k)}$

- a [random variable](Random_Variable) with this distribution is written as $X \sim \text{Gamma}(k, \theta)$
- the density depends on $x$ only through $x^{k - 1}$ and $e^{-x / \theta}$
- for large $k$ the distribution is close to normal, by the central limit theorem

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = \cfrac{\gamma(k, \ x / \theta)}{\Gamma(k)}$ for $x \geqslant 0$, where $\gamma$ is the lower incomplete gamma function
- $F(x) = 0$ for $x < 0$
- there is no simple closed form, the values are computed numerically

### Moments
- $E[X] = k \theta$
- $\text{Var}(X) = k \theta^2$

<!-- CALCULATOR SLOT -->

### Example
Take shape $k = 2$ and scale $\theta = 2$. Then:
- $E[X] = 2 \cdot 2 = 4$
- $\text{Var}(X) = 2 \cdot 2^2 = 8$
- $f(4) = \dfrac{4^{1} e^{-4 / 2}}{\Gamma(2) \cdot 2^2} = \dfrac{4 e^{-2}}{4} \approx 0.135$
- $F(4) \approx 0.594$, so $P(X \leqslant 4) \approx 0.594$

## Relations
- the [Exponential Distribution](Exponential_Distribution) is its case $k = 1$
- the [Chi-Squared Distribution](Chi-Squared_Distribution) is its case with shape $\text{df}/2$ and scale $2$
- the sum of $k$ independent exponential variables with scale $\theta$ follows it for integer $k$ (the Erlang distribution)
- the sum of independent gamma variables with the same scale $\theta$ is gamma, with the shapes added
- it is a conjugate prior for the rate of the [Poisson Distribution](Poisson_Distribution) and of the [Exponential Distribution](Exponential_Distribution)

## See Also
- [Exponential Distribution](Exponential_Distribution)
- [Chi-Squared Distribution](Chi-Squared_Distribution)
- [Poisson Distribution](Poisson_Distribution)
