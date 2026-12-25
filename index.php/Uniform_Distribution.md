---
layout: default
permalink: /Uniform_Distribution
tags:
- probability
- probability-distributions
title: Uniform Distribution
last_updated: 2026-12-25
---
## Uniform Distribution

| | |
| --- | --- |
| **Definition** | The distribution of a [random variable](Random_Variable) that is equally likely to take any value in $[a, b]$ |
| **Parameters** | $a < b$, the ends of the interval |
| **Support** | $x \in [a, b]$ |
| **PDF** | $f(x) = \dfrac{1}{b - a}$ for $a \leqslant x \leqslant b$, and $0$ otherwise |
| **Mean** | $E[X] = \dfrac{a + b}{2}$ |
| **Variance** | $\text{Var}(X) = \dfrac{(b - a)^2}{12}$ |

- equally spread without any mode
- the density is constant on $[a, b]$, it does not depend on $x$
- all intervals of the same length inside $[a, b]$ have the same probability
- $X \sim U(a, b)$
- the case $a = 0$, $b = 1$ is the standard uniform distribution

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{1}{b - a}$ for $a \leqslant x \leqslant b$
- $f(x) = 0$ for $x < a$ or $x > b$
- the height is $\dfrac{1}{b - a}$: the area under the density is $1$
- for $a \leqslant c \leqslant d \leqslant b$: $P(c \leqslant X \leqslant d) = \dfrac{d - c}{b - a}$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = 0$ for $x < a$
- $F(x) = \dfrac{x - a}{b - a}$ for $a \leqslant x \leqslant b$
- $F(x) = 1$ for $x > b$
- a straight line from $0$ at $a$ to $1$ at $b$

### Moments
- $E[X] = \dfrac{a + b}{2}$
- $\text{Var}(X) = \dfrac{(b - a)^2}{12}$
- mean = median = the middle of the interval

*Proof* for the expected value:
- $E[X] = \int_a^b x \dfrac{1}{b - a} dx = \dfrac{1}{b - a} \cdot \dfrac{b^2 - a^2}{2} = \dfrac{a + b}{2}$
- and $E[X^2] = \int_a^b x^2 \dfrac{1}{b - a} dx = \dfrac{b^3 - a^3}{3(b - a)} = \dfrac{a^2 + ab + b^2}{3}$
- thus $\text{Var}(X) = E[X^2] - E^2[X] = \dfrac{a^2 + ab + b^2}{3} - \dfrac{(a + b)^2}{4} = \dfrac{(b - a)^2}{12}$

In R:
- `runif(n, min = a, max = b)` generates $n$ values from $U(a, b)$, see [Simulation Basics in R](Simulation_Basics_in_R)

{% include distribution-calculator.html type="uniform" title="Uniform Distribution Calculator" defaults='{"a":0,"b":10,"x":3}' %}

### Example
$a = 0$, $b = 10$:
- $f(x) = 0.1$ on $[0, 10]$
- $E[X] = 5$
- $\text{Var}(X) = \dfrac{100}{12} \approx 8.33$
- $F(3) = \dfrac{3}{10} = 0.3$
- $P(2 \leqslant X \leqslant 5) = \dfrac{5 - 2}{10} = 0.3$

## Relations
- if $U \sim U(0, 1)$ and $F$ is a [cumulative distribution function](Cumulative_Distribution_Function), then $F^{-1}(U)$ has distribution $F$ -- this is how simulation generates values from other distributions
- the [Beta Distribution](Beta_Distribution) with $\alpha = \beta = 1$ is $U(0, 1)$
- the sum of $n$ independent $U(0, 1)$ variables has the Irwin-Hall distribution, and by the central limit theorem it is close to [normal](Normal_Distribution) for large $n$

## See Also
- [Beta Distribution](Beta_Distribution)
- [Normal Distribution](Normal_Distribution)
- [Random Variable](Random_Variable)
