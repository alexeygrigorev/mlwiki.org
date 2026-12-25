---
layout: default
permalink: /Logistic_Distribution
tags:
- probability
- probability-distributions
title: Logistic Distribution
last_updated: 2026-12-25
---
## Logistic Distribution

This page is about the distribution. It is not [Logistic Regression](Logistic_Regression), the classification method: that method uses the CDF of this distribution as its model for probabilities.

| | |
| --- | --- |
| **Definition** | A symmetric bell-shaped distribution whose CDF is the logistic function |
| **Parameters** | $\mu$, location (real); $s > 0$, scale (real) |
| **Support** | $x \in (-\infty, \infty)$ |
| **PDF** | $f(x) = \dfrac{e^{-(x - \mu)/s}}{s \left( 1 + e^{-(x - \mu)/s} \right)^2}$ |
| **Mean** | $E[X] = \mu$ |
| **Variance** | $\text{Var}(X) = \dfrac{\pi^2 s^2}{3}$ |

- looks like the [Normal Distribution](Normal_Distribution): symmetric, bell-shaped, centered at $\mu$
- the difference is the tails: heavier, they fall off exponentially, not like a Gaussian
- its CDF is the logistic function, the sigmoid -- the name comes from it

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{e^{-(x - \mu)/s}}{s \left( 1 + e^{-(x - \mu)/s} \right)^2}$
- the peak is at $\mu$, and its height is $\dfrac{1}{4s}$
- the density can be written through the CDF: $f(x) = \dfrac{F(x) \, (1 - F(x))}{s}$
- the standard logistic distribution is the case $\mu = 0$, $s = 1$
- it is also called the sech-squared distribution, because the density is proportional to $\text{sech}^2 \left( \dfrac{x - \mu}{2s} \right)$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = \dfrac{1}{1 + e^{-(x - \mu)/s}}$
- this is the logistic function itself, also written as a sigmoid
- the quantile function is the logit: $Q(p) = \mu + s \ln \dfrac{p}{1 - p}$, so quantiles are computed directly, with no tables

### Moments
- $E[X] = \mu$
- $\text{Var}(X) = \dfrac{\pi^2 s^2}{3}$, so the standard deviation is $\dfrac{\pi s}{\sqrt{3}} \approx 1.814 \, s$
- mean, median and mode are all equal to $\mu$
- the excess kurtosis is $6/5$, for every $s$: the tails are heavier than the normal tails

- the CDF itself is the logistic function: $F(x) = \dfrac{1}{1 + e^{-(x - \mu) / s}}$
- the odds form: $\dfrac{F(x)}{1 - F(x)} = e^{(x - \mu) / s}$, i.e. the log-odds grow linearly in $x$
- this is where [Logistic Regression](Logistic_Regression) takes its name from, the distribution itself is a distribution of a continuous variable

In R:
- `rlogis(n, location = mu, scale = s)` generates $n$ values, see [Simulation Basics in R](Simulation_Basics_in_R)

<!-- calculator pending component: type=logistic is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $\mu = 0$ and $s = 1$. The density at the center is $f(0) = 0.25$. The CDF at 1 is $F(1) = \dfrac{1}{1 + e^{-1}} \approx 0.731$: about 73% of the probability lies below 1. The mean is $E[X] = 0$ and the variance is $\text{Var}(X) = \pi^2 / 3 \approx 3.290$. The quartiles are at $\pm \ln 3 \approx \pm 1.099$.

## Relations
- its CDF is the function that [Logistic Regression](Logistic_Regression) fits: the model says $P(y = 1 \mid x)$ is this CDF of a linear function of $x$
- the difference of two independent [Gumbel Distribution](Gumbel_Distribution) variables with the same scale $s$ follows the logistic distribution with that $s$
- like the [Normal Distribution](Normal_Distribution) it is symmetric and bell-shaped, but with heavier tails; it is sometimes used in its place because its CDF has a closed form and the normal CDF does not

## See Also
- [Logistic Regression](Logistic_Regression)
- [Gumbel Distribution](Gumbel_Distribution)
- [Normal Distribution](Normal_Distribution)
