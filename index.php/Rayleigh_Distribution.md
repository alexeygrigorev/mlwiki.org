---
layout: default
permalink: /Rayleigh_Distribution
tags:
- probability
- probability-distributions
title: Rayleigh Distribution
last_updated: 2026-12-25
---
## Rayleigh Distribution

| | |
| --- | --- |
| **Definition** | The distribution of the length $R = \sqrt{X^2 + Y^2}$ of a two-dimensional vector whose components are independent normal variables with mean 0 and standard deviation $\sigma$ |
| **Parameters** | $\sigma > 0$, scale |
| **Support** | $x \in [0, \infty)$ |
| **PDF** | $f(x) = \dfrac{x}{\sigma^2} \exp \left( -\dfrac{x^2}{2\sigma^2} \right)$ for $x \geqslant 0$ |
| **Mean** | $E[X] = \sigma \sqrt{\dfrac{\pi}{2}} \approx 1.253 \, \sigma$ |
| **Variance** | $\text{Var}(X) = \dfrac{4 - \pi}{2} \, \sigma^2 \approx 0.429 \, \sigma^2$ |

The Rayleigh distribution answers a simple question: if a point lands at $(X, Y)$, where both coordinates are independent normal noise, how far from the center does it land? The distance follows this distribution. It is used for wind speeds, wave heights and distances from a target. It is named after Lord Rayleigh.

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{x}{\sigma^2} \exp \left( -\dfrac{x^2}{2\sigma^2} \right)$ for $x \geqslant 0$, and $f(x) = 0$ for $x < 0$
- the density starts at 0, rises to its peak at the mode $x = \sigma$, then falls off
- the single parameter $\sigma$ is the standard deviation of each of the two components
- the hazard rate grows linearly: $h(x) = x / \sigma^2$, which is why the distribution is used for lifetimes of items that wear out

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = 1 - \exp \left( -\dfrac{x^2}{2\sigma^2} \right)$ for $x \geqslant 0$
- so the upper tail is simple: $P(X > x) = \exp \left( -\dfrac{x^2}{2\sigma^2} \right)$

### Moments
- $E[X] = \sigma \sqrt{\dfrac{\pi}{2}} \approx 1.253 \, \sigma$
- $\text{Var}(X) = \dfrac{4 - \pi}{2} \, \sigma^2 \approx 0.429 \, \sigma^2$
- the mode is $\sigma$ and the median is $\sigma \sqrt{2 \ln 2} \approx 1.177 \, \sigma$

*Proof* for the CDF:
- $F(x) = \int_0^x \dfrac{t}{\sigma^2} e^{-t^2 / (2 \sigma^2)} dt$
- substitute $u = t^2 / (2 \sigma^2)$: the integral becomes $\int_0^{x^2 / (2 \sigma^2)} e^{-u} du$
- thus $F(x) = 1 - e^{-x^2 / (2 \sigma^2)}$

<!-- calculator pending component: type=rayleigh is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $\sigma = 1$. The density at the mode is $f(1) = e^{-1/2} \approx 0.607$, the highest value the density takes. The CDF at 1 is $F(1) = 1 - e^{-1/2} \approx 0.393$: about 39% of the points land within one unit of the center. The mean is $E[X] \approx 1.253$ and the variance is $\text{Var}(X) \approx 0.429$. The upper tail at 1 is $P(X > 1) = e^{-1/2} \approx 0.607$.

## Relations
- if $X$ and $Y$ are independent [Normal Distribution](Normal_Distribution) variables with mean 0 and standard deviation $\sigma$, then $\sqrt{X^2 + Y^2}$ follows the Rayleigh distribution with parameter $\sigma$
- it is a special case of the Weibull distribution, with shape 2
- $\dfrac{R^2}{2\sigma^2}$ follows the standard [Exponential Distribution](Exponential_Distribution): the squared distance is exponential, the distance itself is Rayleigh
- with $\sigma = 1$ it is also the chi distribution with 2 degrees of freedom, a relative of the [Chi-Squared Distribution](Chi-Squared_Distribution)

## See Also
- [Normal Distribution](Normal_Distribution)
- [Exponential Distribution](Exponential_Distribution)
- [Chi-Squared Distribution](Chi-Squared_Distribution)
