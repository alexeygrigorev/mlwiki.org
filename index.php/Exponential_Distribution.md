---
layout: default
permalink: /Exponential_Distribution
tags:
- probability
- probability-distributions
title: Exponential Distribution
---
## Exponential Distribution

The exponential distribution is a continuous probability distribution that describes the time between events in a Poisson process -- events that occur independently at a constant average rate $\lambda$. It is the standard model for waiting times: the time until the next customer arrives, until a component fails, until the next call comes in.

[Probability density function](Distribution_Function):
- $f(x) = \left\{ \begin{array}{lll} 0 & \mbox{if} & x < 0 \\ \lambda e^{-\lambda x} & \mbox{if} & x \geqslant 0 \end{array} \right.$

- $F(X) = \int_{-\infty}^{x} f(x) dx = \int_{-\infty}^{0} 0 dx + \lambda \int_{0}^{x} e^{-\lambda x} dx = 1 - e^{-\lambda x}$

### Moments
- $\mathbb{E}[X] = \frac{1}{\lambda}$
- $\text{Var}(X) = \frac{1}{\lambda^2}$
- $\mathbb{E}[X] = \sigma(X) = \frac{1}{\lambda}$

### Example
Customers arrive at a shop at a rate of $\lambda = 0.5$ per minute. The expected waiting time for the next customer is $\mathbb{E}[X] = 1 / \lambda = 2$ minutes, and the probability that the next customer arrives within one minute is $P(X \leqslant 1) = 1 - e^{-0.5} \approx 0.39$.
