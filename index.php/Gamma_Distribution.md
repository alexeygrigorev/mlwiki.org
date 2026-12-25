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

- $X \sim \text{Gamma}(k, \theta)$
- a two-parameter family on positive values: waiting times, sums of exponentials
- $k$ controls the shape, $\theta$ stretches the scale

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{x^{k - 1} e^{-x / \theta}}{\Gamma(k) \theta^k}$ for $x > 0$, and $0$ otherwise
- $\Gamma(k)$ is the gamma function, $\Gamma(k) = (k - 1)!$ for integer $k$
- for $k < 1$ the density falls from infinity at $0$
- for $k = 1$ it is the [exponential distribution](Exponential_Distribution)
- for $k > 1$ it has one peak and a right tail
- with the rate $\beta = 1 / \theta$ the same density is written as $f(x) = \dfrac{\beta^k x^{k - 1} e^{- \beta x}}{\Gamma(k)}$
- for large $k$ it is close to [normal](Normal_Distribution), by the central limit theorem

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = \cfrac{\gamma(k, \ x / \theta)}{\Gamma(k)}$ for $x \geqslant 0$, where $\gamma$ is the lower incomplete gamma function
- $F(x) = 0$ for $x < 0$
- no simple closed form, the values are computed numerically

### Moments
- $E[X] = k \theta$
- $\text{Var}(X) = k \theta^2$

*Proof* for integer $k$:
- let $X$ be the time until the $k$-th event of a Poisson process
  - $X = X_1 + X_2 + ... + X_k$,
  - where $X_i$ is the time between event $i - 1$ and event $i$
- the $X_i$ are independent exponential variables with scale $\theta$
- $E[X_i] = \theta$, thus $E[X] = \sum E[X_i] = k \theta$
- $\text{Var}(X_i) = \theta^2$, and the $X_i$ are independent, thus $\text{Var}(X) = \sum \text{Var}(X_i) = k \theta^2$

In R:
- `rgamma(n, shape = k, scale = theta)` generates $n$ values, see [Simulation Basics in R](Simulation_Basics_in_R)

<!-- calculator pending component: type=gamma is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $k = 2$ and $\theta = 2$. Then:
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
