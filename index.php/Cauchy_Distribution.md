---
layout: default
permalink: /Cauchy_Distribution
tags:
- probability
- probability-distributions
title: Cauchy Distribution
last_updated: 2026-12-25
---
## Cauchy Distribution

| | |
| --- | --- |
| **Definition** | The distribution of the ratio of two independent standard normal variables; a bell-shaped distribution with very heavy tails |
| **Parameters** | $x_0$, location (real); $\gamma > 0$, scale (real) |
| **Support** | $x \in (-\infty, \infty)$ |
| **PDF** | $f(x) = \dfrac{1}{\pi \gamma \left[ 1 + \left( \dfrac{x - x_0}{\gamma} \right)^2 \right]}$ |
| **Mean** | does not exist |
| **Variance** | does not exist |

- looks like the [Normal Distribution](Normal_Distribution): a symmetric bell centered at $x_0$
- the difference is the tails: they fall off so slowly that very large values are not rare
- because of the tails there is no mean and no variance -- this is the main fact of this distribution

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{1}{\pi \gamma \left[ 1 + \left( \dfrac{x - x_0}{\gamma} \right)^2 \right]} = \dfrac{1}{\pi} \cdot \dfrac{\gamma}{(x - x_0)^2 + \gamma^2}$
- the standard Cauchy distribution is the case $x_0 = 0$, $\gamma = 1$: $f(x) = \dfrac{1}{\pi (1 + x^2)}$
- the peak is at $x_0$, and its height is $\dfrac{1}{\pi \gamma}$
- $\gamma$ is the half-width at half-maximum: at $x = x_0 \pm \gamma$ the density is half of the peak
- far from the center the density falls off like $1 / x^2$: slow enough that extreme values are common

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = \dfrac{1}{\pi} \arctan \left( \dfrac{x - x_0}{\gamma} \right) + \dfrac{1}{2}$
- the quartiles are $x_0 - \gamma$ and $x_0 + \gamma$, so half of the probability lies within $\gamma$ of the center

### Moments
- $E[X]$ does not exist: the integral for it does not converge, because the positive and negative parts are both infinite
- $\text{Var}(X)$ does not exist either
- the median and the mode do exist, and both are equal to $x_0$
- the average of independent Cauchy variables has the same Cauchy distribution as one variable: averaging does not help, the sample mean does not settle down

Compute $F(1)$ step by step:
- $F(x) = \dfrac{1}{2} + \dfrac{1}{\pi} \arctan\left(\dfrac{x - x_0}{\gamma}\right)$
- at $x = 1$, $x_0 = 0$, $\gamma = 1$: $F(1) = \dfrac{1}{2} + \dfrac{1}{\pi} \cdot \dfrac{\pi}{4} = 0.75$
- half of the probability sits in $[-1, 1]$, and half outside it -- the tails are that heavy

In R:
- `rcauchy(n, location = x0, scale = gamma)` generates $n$ values, see [Simulation Basics in R](Simulation_Basics_in_R)

<!-- calculator pending component: type=cauchy is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take the standard Cauchy distribution, $x_0 = 0$ and $\gamma = 1$. The density at the center is $f(0) = 1 / \pi \approx 0.318$. Further, $F(1) = 0.75$ and $F(-1) = 0.25$, so $P(-1 \leqslant X \leqslant 1) = 0.5$: half of the probability sits within one unit of the center, and the other half is spread over the rest of the line, however far out.

## Relations
- the [T Distribution](T_Distribution) with $\text{df} = 1$ is the Cauchy distribution
- it is the distribution of the ratio of two independent standard [Normal Distribution](Normal_Distribution) variables
- it is the standard counterexample for the law of large numbers and the [Central Limit Theorem](Central_Limit_Theorem): both need a finite mean (and a finite variance), and here there is none
- it is a stable distribution: sums of independent Cauchy variables are again Cauchy, after rescaling
- in physics the same curve is called the Lorentz distribution

## See Also
- [T Distribution](T_Distribution)
- [Normal Distribution](Normal_Distribution)
- [Central Limit Theorem](Central_Limit_Theorem)
