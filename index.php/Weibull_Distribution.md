---
layout: default
permalink: /Weibull_Distribution
tags:
- probability
- probability-distributions
title: Weibull Distribution
last_updated: 2026-12-25
---
## Weibull Distribution

| | |
| --- | --- |
| **Definition** | A distribution for lifetimes and times to failure, with a failure rate that can grow or fall with time |
| **Parameters** | $\lambda > 0$ scale, $k > 0$ shape |
| **Support** | $x \in [0, \infty)$ |
| **PDF** | $f(x) = \dfrac{k}{\lambda} \left(\dfrac{x}{\lambda}\right)^{k - 1} e^{-(x / \lambda)^k}$ for $x \geqslant 0$ |
| **Mean** | $E[X] = \lambda \, \Gamma\left(1 + \dfrac{1}{k}\right)$ |
| **Variance** | $\text{Var}(X) = \lambda^2 \left[\Gamma\left(1 + \dfrac{2}{k}\right) - \left(\Gamma\left(1 + \dfrac{1}{k}\right)\right)^2\right]$ |

- $X \sim \text{Weibull}(\lambda, k)$
- lifetimes: the time until a part fails, until a material breaks
- $\lambda$ sets the typical size of the values
- $k$ controls the failure rate:
  - $k < 1$: the failure rate falls with time
  - $k = 1$: it is constant -- the [exponential distribution](Exponential_Distribution)
  - $k > 1$: it grows with time, as with aging parts

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{k}{\lambda} \left(\dfrac{x}{\lambda}\right)^{k - 1} e^{-(x / \lambda)^k}$ for $x \geqslant 0$
- $f(x) = 0$ for $x < 0$
- the failure rate (hazard) is $h(x) = \dfrac{k}{\lambda} \left(\dfrac{x}{\lambda}\right)^{k - 1}$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = 1 - e^{-(x / \lambda)^k}$ for $x \geqslant 0$
- $F(x) = 0$ for $x < 0$
- so the survival probability is $P(X > x) = e^{-(x / \lambda)^k}$
- at $x = \lambda$: $F(\lambda) = 1 - e^{-1} \approx 0.632$ for every $k$

### Moments
- $E[X] = \lambda \, \Gamma\left(1 + \dfrac{1}{k}\right)$
- $\text{Var}(X) = \lambda^2 \left[\Gamma\left(1 + \dfrac{2}{k}\right) - \left(\Gamma\left(1 + \dfrac{1}{k}\right)\right)^2\right]$
- in general $E[X^n] = \lambda^n \Gamma\left(1 + \dfrac{n}{k}\right)$

*Proof* for the moments:
- $E[X^n] = \int_0^\infty x^n \dfrac{k}{\lambda} \left(\dfrac{x}{\lambda}\right)^{k - 1} e^{-(x / \lambda)^k} dx$
- substitute $t = (x / \lambda)^k$: the integral becomes $\lambda^n \int_0^\infty t^{n / k} e^{-t} dt = \lambda^n \Gamma\left(1 + \dfrac{n}{k}\right)$
- $n = 1$ gives the mean, $n = 2$ together with the mean gives the variance

In R:
- `rweibull(n, shape = k, scale = lambda)` generates $n$ values, see [Simulation Basics in R](Simulation_Basics_in_R)

<!-- calculator pending component: type=weibull is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $\lambda = 2$ and $k = 1.5$. Then:
- $E[X] = 2 \, \Gamma\left(1 + \dfrac{1}{1.5}\right) \approx 1.805$
- $\text{Var}(X) \approx 1.503$
- $f(1) = \dfrac{1.5}{2} \left(\dfrac{1}{2}\right)^{0.5} e^{-(1 / 2)^{1.5}} \approx 0.372$
- $F(1) = 1 - e^{-(1 / 2)^{1.5}} \approx 0.298$, so $P(X \leqslant 1) \approx 0.298$

## Relations
- the [Exponential Distribution](Exponential_Distribution) is its case $k = 1$, with rate $1 / \lambda$
- for $k = 2$ it is the Rayleigh distribution
- if $U$ is uniform on $[0, 1]$, then $\lambda (-\ln(1 - U))^{1 / k}$ has the Weibull distribution
- the minimum of independent Weibull variables with the same shape $k$ is again Weibull, with a smaller scale

## See Also
- [Exponential Distribution](Exponential_Distribution)
- [Gamma Distribution](Gamma_Distribution)
- [Pareto Distribution](Pareto_Distribution)
