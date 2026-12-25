---
layout: default
permalink: /Pareto_Distribution
tags:
- probability
- probability-distributions
title: Pareto Distribution
last_updated: 2026-12-25
---
## Pareto Distribution

| | |
| --- | --- |
| **Definition** | A power-law distribution on $[x_m, \infty)$: the probability of large values falls as a power of the value |
| **Parameters** | $x_m > 0$ scale (the minimum value), $\alpha > 0$ shape |
| **Support** | $x \in [x_m, \infty)$ |
| **PDF** | $f(x) = \dfrac{\alpha x_m^{\alpha}}{x^{\alpha + 1}}$ for $x \geqslant x_m$ |
| **Mean** | $E[X] = \dfrac{\alpha x_m}{\alpha - 1}$ for $\alpha > 1$, does not exist for $\alpha \leqslant 1$ |
| **Variance** | $\text{Var}(X) = \dfrac{\alpha x_m^2}{(\alpha - 1)^2 (\alpha - 2)}$ for $\alpha > 2$, infinite for $\alpha \leqslant 2$ |

Note: this is the Pareto distribution, not Pareto dominance from decision theory.

- $X \sim \text{Pareto}(x_m, \alpha)$
- values with a heavy right tail: incomes, city sizes, file sizes
- most values are close to the minimum $x_m$, but very large values still occur
- it is the distribution behind the 80/20 rule
- $\alpha$ controls the tail: small $\alpha$ -- a heavier tail
- for small $\alpha$ even the mean does not exist

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{\alpha x_m^{\alpha}}{x^{\alpha + 1}}$ for $x \geqslant x_m$
- $f(x) = 0$ for $x < x_m$
- the largest density is at $x = x_m$, and it falls as a power of $x$
- the tail probability is $P(X > x) = \left(\dfrac{x_m}{x}\right)^{\alpha}$ for $x \geqslant x_m$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = 1 - \left(\dfrac{x_m}{x}\right)^{\alpha}$ for $x \geqslant x_m$
- $F(x) = 0$ for $x < x_m$
- the median is $x_m 2^{1 / \alpha}$

### Moments
- $E[X] = \dfrac{\alpha x_m}{\alpha - 1}$ for $\alpha > 1$, and infinite for $\alpha \leqslant 1$
- $\text{Var}(X) = \dfrac{\alpha x_m^2}{(\alpha - 1)^2 (\alpha - 2)}$ for $\alpha > 2$, and infinite for $\alpha \leqslant 2$
- in general $E[X^n]$ is finite only for $n < \alpha$

*Proof* for the expected value:
- $E[X] = \int_{x_m}^{\infty} x \dfrac{\alpha x_m^{\alpha}}{x^{\alpha + 1}} dx = \alpha x_m^{\alpha} \int_{x_m}^{\infty} x^{- \alpha} dx$
- the integral converges only for $\alpha > 1$, and then it is $\dfrac{x_m^{1 - \alpha}}{\alpha - 1}$
- thus $E[X] = \alpha x_m^{\alpha} \cdot \dfrac{x_m^{1 - \alpha}}{\alpha - 1} = \dfrac{\alpha x_m}{\alpha - 1}$

<!-- calculator pending component: type=pareto is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $x_m = 1$ and $\alpha = 2$. Then:
- $E[X] = \dfrac{2 \cdot 1}{2 - 1} = 2$
- the variance is infinite, because $\alpha = 2$ is not larger than $2$
- $f(2) = \dfrac{2 \cdot 1^2}{2^3} = 0.25$
- $P(X > 2) = \left(\dfrac{1}{2}\right)^2 = 0.25$
- $F(3) = 1 - \left(\dfrac{1}{3}\right)^2 = \dfrac{8}{9} \approx 0.889$

## Relations
- if $X$ is Pareto with parameters $x_m$ and $\alpha$, then $\ln(X / x_m)$ has the [Exponential Distribution](Exponential_Distribution) with rate $\alpha$
- if $U$ is uniform on $[0, 1]$, then $x_m (1 - U)^{-1 / \alpha}$ has the Pareto distribution
- the [Log-Normal Distribution](Log-Normal_Distribution) also has a heavy right tail, but its tail falls faster than any power

## See Also
- [Exponential Distribution](Exponential_Distribution)
- [Log-Normal Distribution](Log-Normal_Distribution)
- [Weibull Distribution](Weibull_Distribution)
