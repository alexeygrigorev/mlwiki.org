---
layout: default
permalink: /Beta_Distribution
tags:
- probability
- probability-distributions
title: Beta Distribution
last_updated: 2026-12-25
---
## Beta Distribution

| | |
| --- | --- |
| **Definition** | A distribution on $[0, 1]$ with two shape parameters, used for proportions and probabilities |
| **Parameters** | $\alpha > 0$ shape, $\beta > 0$ shape |
| **Support** | $x \in [0, 1]$ |
| **PDF** | $f(x) = \dfrac{x^{\alpha - 1} (1 - x)^{\beta - 1}}{B(\alpha, \beta)}$ for $0 \leqslant x \leqslant 1$ |
| **Mean** | $E[X] = \dfrac{\alpha}{\alpha + \beta}$ |
| **Variance** | $\text{Var}(X) = \dfrac{\alpha \beta}{(\alpha + \beta)^2 (\alpha + \beta + 1)}$ |

- $X \sim \text{Beta}(\alpha, \beta)$
- used for values that are proportions or probabilities themselves
- by changing $\alpha$ and $\beta$ the density can be flat, bell-shaped, or pushed to one of the ends
- $B(\alpha, \beta) = \dfrac{\Gamma(\alpha) \Gamma(\beta)}{\Gamma(\alpha + \beta)}$ is the beta function -- only a constant that makes the density integrate to $1$

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{x^{\alpha - 1} (1 - x)^{\beta - 1}}{B(\alpha, \beta)}$ for $0 \leqslant x \leqslant 1$, and $0$ otherwise
- for $\alpha = \beta = 1$ the density is constant: the [Uniform Distribution](Uniform_Distribution) on $[0, 1]$
- for $\alpha, \beta > 1$ the density has one peak inside the interval, at $\dfrac{\alpha - 1}{\alpha + \beta - 2}$
- for $\alpha < 1$ the density goes to infinity at $0$, for $\beta < 1$ at $1$
- larger $\alpha + \beta$ with the same mean means a smaller variance
- the distribution is symmetric when $\alpha = \beta$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = I_x(\alpha, \beta)$ for $0 \leqslant x \leqslant 1$, where $I_x$ is the regularized incomplete beta function
- $F(x) = 0$ for $x < 0$ and $F(x) = 1$ for $x > 1$
- no simple closed form in general, the values are computed numerically

### Moments
- $E[X] = \dfrac{\alpha}{\alpha + \beta}$
- $\text{Var}(X) = \dfrac{\alpha \beta}{(\alpha + \beta)^2 (\alpha + \beta + 1)}$

*Proof* for the expected value:
- $E[X] = \dfrac{B(\alpha + 1, \beta)}{B(\alpha, \beta)}$, because the factor $x$ in $x \cdot x^{\alpha - 1}$ raises the first parameter by $1$
- $B(\alpha + 1, \beta) = \dfrac{\Gamma(\alpha + 1) \Gamma(\beta)}{\Gamma(\alpha + \beta + 1)} = \dfrac{\alpha}{\alpha + \beta} B(\alpha, \beta)$, since $\Gamma(t + 1) = t \Gamma(t)$
- thus $E[X] = \dfrac{\alpha}{\alpha + \beta}$

In R:
- `rbeta(n, shape1 = alpha, shape2 = beta)` generates $n$ values, see [Simulation Basics in R](Simulation_Basics_in_R)

<!-- calculator pending component: type=beta is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $\alpha = 2$ and $\beta = 5$. Then:
- $E[X] = \dfrac{2}{7} \approx 0.286$
- $\text{Var}(X) = \dfrac{2 \cdot 5}{7^2 \cdot 8} = \dfrac{10}{392} \approx 0.0255$
- $f(0.3) = \dfrac{0.3 \cdot 0.7^4}{B(2, 5)} \approx 2.161$
- $F(0.5) = 0.890625 \approx 0.891$, so $P(X \leqslant 0.5) \approx 0.891$

## Relations
- it is the conjugate prior for the success probability of the [Binomial Distribution](Binomial_Distribution) and of the [Bernoulli Distribution](Bernoulli_Distribution): with a $\text{Beta}(\alpha, \beta)$ prior and $s$ successes and $f$ failures in the data, the posterior is $\text{Beta}(\alpha + s, \beta + f)$
- the [Uniform Distribution](Uniform_Distribution) on $[0, 1]$ is its case $\alpha = \beta = 1$
- if $U$ and $V$ are independent gamma variables with shapes $\alpha$ and $\beta$ and the same scale, then $\dfrac{U}{U + V}$ has the beta distribution with parameters $\alpha$ and $\beta$

## See Also
- [Binomial Distribution](Binomial_Distribution)
- [Uniform Distribution](Uniform_Distribution)
- [Gamma Distribution](Gamma_Distribution)
