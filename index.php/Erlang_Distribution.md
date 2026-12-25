---
layout: default
permalink: /Erlang_Distribution
tags:
- probability
- probability-distributions
title: Erlang Distribution
last_updated: 2026-12-25
---
## Erlang Distribution

| | |
| --- | --- |
| **Definition** | The distribution of the sum of $k$ independent exponential [random variable](Random_Variable)s with the same rate $\lambda$ |
| **Parameters** | $k \in \{1, 2, 3, \dots\}$, the shape (an integer); $\lambda > 0$, the rate |
| **Support** | $x \in [0, \infty)$ |
| **PDF** | $f(x) = \dfrac{\lambda^k x^{k - 1} e^{-\lambda x}}{(k - 1)!}$ for $x \geqslant 0$ |
| **Mean** | $E[X] = \dfrac{k}{\lambda}$ |
| **Variance** | $\text{Var}(X) = \dfrac{k}{\lambda^2}$ |

- continuous distribution on the non-negative numbers
- it is the [Gamma Distribution](Gamma_Distribution) with an integer shape parameter
- it gives the waiting time until the $k$-th event of a Poisson process

The Erlang distribution is a continuous probability distribution that describes the total waiting time for $k$ events that happen one after another, each with rate $\lambda$. It is the distribution of the sum of $k$ independent exponential variables with the same rate. It is named after A. K. Erlang, who used it for telephone traffic.

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{\lambda^k x^{k - 1} e^{-\lambda x}}{(k - 1)!}$ for $x \geqslant 0$, and $f(x) = 0$ for $x < 0$
- for $k = 1$ it is the exponential distribution: $f(x) = \lambda e^{-\lambda x}$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = 1 - e^{-\lambda x} \sum_{j=0}^{k - 1} \dfrac{(\lambda x)^j}{j!}$ for $x \geqslant 0$
- the sum is the probability that a [Poisson Distribution](Poisson_Distribution) variable with mean $\lambda x$ is at most $k - 1$
- so $1 - F(x)$ is the probability that fewer than $k$ events happen by time $x$

### Moments
- $E[X] = \dfrac{k}{\lambda}$
- $\text{Var}(X) = \dfrac{k}{\lambda^2}$
- both follow from the sum: each exponential term has mean $\dfrac{1}{\lambda}$ and variance $\dfrac{1}{\lambda^2}$, and there are $k$ terms

*Proof* for the moments:
- let $X$ be the time until the $k$-th event of a Poisson process
  - $X = X_1 + X_2 + ... + X_k$,
  - where $X_i$ is the time between event $i - 1$ and event $i$
- the $X_i$ are independent exponential variables with rate $\lambda$
- $E[X_i] = \dfrac{1}{\lambda}$, thus $E[X] = \dfrac{k}{\lambda}$
- $\text{Var}(X_i) = \dfrac{1}{\lambda^2}$, thus $\text{Var}(X) = \dfrac{k}{\lambda^2}$
- the same computation as on the [Gamma Distribution](Gamma_Distribution) page, only $k$ is an integer here

<!-- calculator pending component: type=erlang is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $k = 3$ and $\lambda = 1$: the waiting time for the third event.
- $f(2) = \dfrac{1^3 \cdot 2^2 \cdot e^{-2}}{2!} = 2 e^{-2} \approx 0.271$
- $F(2) = 1 - e^{-2} \left( 1 + 2 + \dfrac{2^2}{2} \right) = 1 - 5 e^{-2} \approx 0.323$
- $E[X] = 3$ and $\text{Var}(X) = 3$

So there is about a 32% chance that the third event happens by time 2, even though on average it happens at time 3.

## Relations
- the sum of independent exponential variables with the same rate $\lambda$ follows the Erlang distribution (a special case of the gamma distribution), and the exponential distribution itself is its case with one term
- it is a special case of the [Gamma Distribution](Gamma_Distribution): the gamma distribution with integer shape $k$ and rate $\lambda$
- it is the distribution of the waiting time until the $k$-th event of a [Poisson Process](Poisson_Process)

## See Also
- [Exponential Distribution](Exponential_Distribution)
- [Gamma Distribution](Gamma_Distribution)
- [Poisson Distribution](Poisson_Distribution)
- [random variable](Random_Variable)
