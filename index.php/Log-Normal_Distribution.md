---
layout: default
permalink: /Log-Normal_Distribution
tags:
- probability
- probability-distributions
title: Log-Normal Distribution
last_updated: 2026-12-25
---
## Log-Normal Distribution

| | |
| --- | --- |
| **Definition** | The distribution of $X = e^{Y}$, where $Y$ is a normal [random variable](Random_Variable) |
| **Parameters** | $\mu$ (any real number), $\sigma > 0$ |
| **Support** | $x \in (0, \infty)$ |
| **PDF** | $f(x) = \dfrac{1}{x \sigma \sqrt{2 \pi}} \exp\left(-\dfrac{(\ln x - \mu)^2}{2 \sigma^2}\right)$ for $x > 0$ |
| **Mean** | $E[X] = \exp\left(\mu + \dfrac{\sigma^2}{2}\right)$ |
| **Variance** | $\text{Var}(X) = \left[\exp(\sigma^2) - 1\right] \exp\left(2 \mu + \sigma^2\right)$ |

- $X$ has the log-normal distribution when $\ln X$ has the [Normal Distribution](Normal_Distribution)
- so $X$ is always positive
- $\mu$ and $\sigma$ are the mean and the standard deviation of $\ln X$, not of $X$ itself
- right-skewed, with a long right tail
- appears when a value is a product of many small positive factors: incomes, prices, sizes of particles
- $X \sim \text{Lognormal}(\mu, \sigma^2)$

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{1}{x \sigma \sqrt{2 \pi}} \exp\left(-\dfrac{(\ln x - \mu)^2}{2 \sigma^2}\right)$ for $x > 0$
- $f(x) = 0$ for $x \leqslant 0$
- the median is $e^{\mu}$, the mode is $\exp(\mu - \sigma^2)$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = \Phi\left(\dfrac{\ln x - \mu}{\sigma}\right)$ for $x > 0$, where $\Phi$ is the CDF of the standard [Normal Distribution](Normal_Distribution)
- also $F(x) = \dfrac{1}{2}\left[1 + \text{erf}\left(\dfrac{\ln x - \mu}{\sigma \sqrt{2}}\right)\right]$
- $F(x) = 0$ for $x \leqslant 0$
- it is just the normal CDF applied to $\ln x$: $F(x) = P(X \leqslant x) = P(\ln X \leqslant \ln x)$

### Moments
- $E[X] = \exp\left(\mu + \dfrac{\sigma^2}{2}\right)$
- $\text{Var}(X) = \left[\exp(\sigma^2) - 1\right] \exp\left(2 \mu + \sigma^2\right)$
- $E[X]$ is larger than the median $e^{\mu}$ because of the right tail

*Proof* for the expected value:
- $E[X] = E[e^{Y}]$, where $Y$ is normal with mean $\mu$ and variance $\sigma^2$
- $E[e^{Y}]$ is the moment generating function of $Y$ at $1$
- for a normal variable it is $\exp\left(\mu + \dfrac{\sigma^2}{2}\right)$, thus $E[X] = \exp\left(\mu + \dfrac{\sigma^2}{2}\right)$

In R:
- `rlnorm(n, meanlog = mu, sdlog = sigma)` generates $n$ values, see [Simulation Basics in R](Simulation_Basics_in_R)

<!-- calculator pending component: type=lognormal is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $\mu = 0$ and $\sigma = 1$. Then:
- the median is $e^0 = 1$
- $E[X] = e^{1 / 2} \approx 1.649$
- $\text{Var}(X) = (e - 1) e \approx 4.671$
- $f(1) = \dfrac{1}{\sqrt{2 \pi}} \approx 0.399$
- $F(1) = \Phi(0) = 0.5$
- $F(2) = \Phi(\ln 2) \approx 0.756$

## Relations
- if $X$ is log-normal, then $\ln X$ is normal, and if $Y$ is normal, then $e^{Y}$ is log-normal
- the product of independent log-normal variables is log-normal, with the $\mu$ values and the $\sigma^2$ values added
- it is the limit of products of many positive factors, by the central limit theorem applied to the logarithms

## See Also
- [Normal Distribution](Normal_Distribution)
- [Gamma Distribution](Gamma_Distribution)
- [Pareto Distribution](Pareto_Distribution)
