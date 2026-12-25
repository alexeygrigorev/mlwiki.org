---
layout: default
permalink: /Distribution_Function
tags:
- distributions
- probability
title: Distribution Function
---

## (Cumulative) [Distribution](Distribution) Function
A *distribution function* $F_X(x)$ 
- is a function that defines the [Probability](Probability) of a [Random Variable](Random_Variable) $X$ having values less than $x$
- i.e. $F_X(x) = P(X < x)$
- this, $F_X(x)$ defines the probability of $X$ taking value on the left of $x$
- for continuous - the area under the [Probability Density Function](Probability_Density_Function) from $-\infty$ to $x$
- it describes the [Distribution](Distribution) of $X$

## Cumulative Distribution Function
The same function $F_X(x) = P(X \leqslant x)$ is written in two ways, depending on the type of $X$:
- discrete: $F_X(x) = \sum_{x_i \leqslant x} P(X = x_i)$ - the sum of the probability mass function up to $x$
- continuous: $F_X(x) = \int_{-\infty}^x f_X(t) \, dt$ - the area under the [Probability Density Function](Probability_Density_Function) up to $x$

## Properties
### Property 1: Sum of Probabilities
$0 \leqslant F(x) \leqslant 1$

### Property 2: Monotonicity
$F_X(x)$ is a monotonic non-decreasing function
- $\Rightarrow$ $P(a \leqslant X \leqslant b) = F_X(a) - F_X(b)$

### Property 3
if $\text{Dom}(X) = (a, b)$ (continuous)
- $F_X(x) = 0$ when $x < a$
- $F_X(x) = 1$ when $x \geqslant b$


## Probability Density Function
A *density* of $F_X(x)$ is a function $f_X(x)$ s.t.
- $f_X(x) = F_X'(x)$

The probability that $X$ will take some value from interval $(a, b)$
- $P(a < X < b) = \int_a^b f_X(x) dx$

The cumulate distribution function $F_X(x)$ can be found by taking an integral of $f_X(x)$
- $F_X(x) = \int_{-\infty}^x f_X(x) dx$

{% include distribution-calculator.html type="genericDiscrete" title="Discrete Distribution Calculator" defaults='{"values":"0, 1, 2","probabilities":"0.25, 0.5, 0.25","x":1}' %}

## Relations
- the distribution function completely determines the distribution: the probability mass function is recovered from it by differences, $P(X = x) = F_X(x) - F_X(x^-)$, and the density by differentiating, $f_X(x) = F_X'(x)$
- its inverse is the quantile function: it gives the value below which a given share of the probability lies
- every distribution has one: the cumulative function of each distribution on this site is given on its own page, e.g. [Binomial Distribution](Binomial_Distribution), [Exponential Distribution](Exponential_Distribution)

## Sources
- Gmurman V.E., Probability Theory and Mathematical [Statistics](Statistics) -- 9th edition. Moscow: Vysshaya Shkola, 2003. (in Russian)
- http://en.wikipedia.org/wiki/Probability_distribution
- http://en.wikipedia.org/wiki/Cumulative_distribution_function
- http://en.wikipedia.org/wiki/Probability_density_function
