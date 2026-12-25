---
layout: default
permalink: /Gumbel_Distribution
tags:
- probability
- probability-distributions
title: Gumbel Distribution
last_updated: 2026-12-25
---
## Gumbel Distribution

| | |
| --- | --- |
| **Definition** | The distribution of the maximum of a sample: the type I extreme value distribution |
| **Parameters** | $\mu$, location (real); $\beta > 0$, scale (real) |
| **Support** | $x \in (-\infty, \infty)$ |
| **PDF** | $f(x) = \dfrac{1}{\beta} \exp \left( -\dfrac{x - \mu}{\beta} - \exp \left( -\dfrac{x - \mu}{\beta} \right) \right)$ |
| **Mean** | $E[X] = \mu + \beta \gamma \approx \mu + 0.577 \, \beta$ |
| **Variance** | $\text{Var}(X) = \dfrac{\pi^2 \beta^2}{6}$ |

The Gumbel distribution models maxima: the largest value in a sample, the highest river level in a year, the strongest wind. When a sample is large and its tails are not too heavy, the maximum, properly rescaled, follows this distribution. This page gives the form for maxima; there is a mirrored form for minima. It is named after Emil Gumbel.

[Probability density function](Distribution_Function):
- with $z = \dfrac{x - \mu}{\beta}$: $f(x) = \dfrac{1}{\beta} e^{-(z + e^{-z})}$
- the mode is $\mu$: the peak of the density is exactly at the location parameter
- the distribution is right-skewed: the right tail is long, the left tail falls off fast
- the standard Gumbel distribution is the case $\mu = 0$, $\beta = 1$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = \exp \left( -\exp \left( -\dfrac{x - \mu}{\beta} \right) \right)$
- an exponential inside an exponential, which is why the left tail dies off so fast
- the quantile function is also simple: $Q(p) = \mu - \beta \ln(-\ln p)$
- at the mode, $F(\mu) = e^{-1} \approx 0.368$

### Moments
- $E[X] = \mu + \beta \gamma$, where $\gamma \approx 0.577$ is the Euler-Mascheroni constant
- $\text{Var}(X) = \dfrac{\pi^2 \beta^2}{6}$, so the standard deviation is $\dfrac{\pi \beta}{\sqrt{6}} \approx 1.283 \, \beta$
- the mean is to the right of the mode $\mu$, by $0.577 \, \beta$: the long right tail pulls it there
- the median is $\mu - \beta \ln(\ln 2) \approx \mu + 0.367 \, \beta$, between the mode and the mean

Compute $F(0)$ for $\mu = 0$, $\beta = 1$ step by step:
- $F(x) = \exp\left(-\exp\left(-\dfrac{x - \mu}{\beta}\right)\right)$
- at $x = 0$: $F(0) = \exp(-\exp(0)) = e^{-1} \approx 0.368$
- the constant $\gamma \approx 0.5772$ in the mean is the Euler-Mascheroni constant

<!-- calculator pending component: type=gumbel is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $\mu = 0$ and $\beta = 1$. The density at 0 is $f(0) = e^{-1} \approx 0.368$, and the CDF at 0 is the same number: $F(0) = e^{-1} \approx 0.368$. So a maximum is below the mode with probability only about 0.37, not 0.5. The mean is $E[X] = \gamma \approx 0.577$ and the variance is $\text{Var}(X) = \pi^2 / 6 \approx 1.645$.

## Relations
- the maximum of $n$ independent Gumbel variables with parameters $(\mu, \beta)$ is again Gumbel, with parameters $(\mu + \beta \ln n, \beta)$
- the difference of two independent Gumbel variables with the same scale follows the [Logistic Distribution](Logistic_Distribution)
- sampling is easy: if $U$ is uniform on $(0, 1)$, then $\mu - \beta \ln(-\ln U)$ follows the Gumbel distribution; this is used in the Gumbel-max trick for sampling from a discrete distribution
- it is the limit distribution for maxima of samples from distributions with exponential-like tails, such as the [Normal Distribution](Normal_Distribution) and the [Exponential Distribution](Exponential_Distribution)

## See Also
- [Logistic Distribution](Logistic_Distribution)
- [Exponential Distribution](Exponential_Distribution)
- [Normal Distribution](Normal_Distribution)
