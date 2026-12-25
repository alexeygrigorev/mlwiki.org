---
layout: default
permalink: /Poisson_Distribution
tags:
- probability
- probability-distributions
title: Poisson Distribution
last_updated: 2026-12-25
---

## Poisson Distribution
The Poisson distribution is a discrete [distribution](Distribution) of the number of events in a fixed interval of time or space. It has one parameter, $\lambda$, the average number of events in this interval. The events occur independently of each other: calls to a telephone exchange, arrivals of customers at a business, a sequence of component failures.

Probability mass function:
- $P(X = k) = e^{-\lambda} \frac{\lambda^k}{k!}$, $k = 0, 1, 2, \dots$

In a [Poisson Process](Poisson_Process) with intensity $\lambda$ per unit of time, the number of events in time $t$ has this distribution with the parameter $\lambda t$:
$P_t(k) = (\lambda t)^k \frac{e^{-\lambda t}}{k!}$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(k) = P(X \leqslant k) = \sum_{i=0}^{k} e^{-\lambda} \frac{\lambda^i}{i!}$
- there is no shorter closed form, so in practice it is computed from this sum (or from tables and software)

Moments:
- $\mu = \mathbb{E}[X] = \lambda$
- $\text{Var}(X) = \lambda$, so $\sigma = \sqrt{\lambda}$

{% include distribution-calculator.html type="poisson" title="Poisson Distribution Calculator" defaults='{"lambda":10,"x":2}' %}

## Example
During one minute, on average 2 calls arrive at a telephone exchange. Find the probability that over 5 minutes:
1. exactly 2 calls arrive
1. fewer than 2 calls arrive
1. at least 2 calls arrive



- Since the event stream is simple, $\lambda = 2, t = 5, k = 2$
- $P_t(k) = (\lambda t)^k \frac{e^{-\lambda t}}{k!}$
- 1. exactly 2 calls arrive in 5 minutes
  $P_5(2) = 10^2 \frac{e^{-10}}{2!} \approx 0.00227$
- 2. fewer than 2 calls arrive
  - by the addition theorem,
  $P_5(k < 2) = P_5(0) + P_5(1) = e^{-10} + \frac{10 e^{-10}}{1!} \approx 0.000499$
- 3. at least 2 events occur
  - the complementary event is "fewer than 2 events occurred"
  $P_5(k \geqslant 2) = 1 - P_5(k < 2) \approx 0.999501$


## Relations
- it is the limit of the [Binomial Distribution](Binomial_Distribution) for large $n$ and small $p$ with $np = \lambda$ -- this is the [Poisson Limit Theorem](Poisson_Limit_Theorem)
- the number of events of a [Poisson Process](Poisson_Process) in an interval of length $t$ follows this distribution with the parameter $\lambda t$
- the waiting time between two consecutive events of a Poisson process follows the [Exponential Distribution](Exponential_Distribution)

## See also
- [Poisson Process](Poisson_Process)
- [Poisson Limit Theorem](Poisson_Limit_Theorem)
- [Exponential Distribution](Exponential_Distribution)
- [Binomial Distribution](Binomial_Distribution)

## Sources
- Gmurman V.E., Probability Theory and Mathematical [Statistics](Statistics) -- 9th edition. Moscow: Vysshaya Shkola, 2003.
