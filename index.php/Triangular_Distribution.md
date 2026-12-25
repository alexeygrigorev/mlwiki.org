---
layout: default
permalink: /Triangular_Distribution
tags:
- probability
- probability-distributions
title: Triangular Distribution
last_updated: 2026-12-25
---
## Triangular Distribution

| | |
| --- | --- |
| **Definition** | A distribution on $[a, b]$ whose density is a triangle: it grows linearly from $a$ to the mode $c$ and falls linearly from $c$ to $b$ |
| **Parameters** | $a$, lower limit; $b > a$, upper limit; $c$, mode, with $a \leqslant c \leqslant b$ |
| **Support** | $x \in [a, b]$ |
| **PDF** | $f(x) = \dfrac{2(x - a)}{(b - a)(c - a)}$ for $a \leqslant x \leqslant c$; $f(x) = \dfrac{2(b - x)}{(b - a)(b - c)}$ for $c \leqslant x \leqslant b$ |
| **Mean** | $E[X] = \dfrac{a + b + c}{3}$ |
| **Variance** | $\text{Var}(X) = \dfrac{a^2 + b^2 + c^2 - ab - ac - bc}{18}$ |

- used when little is known about a value: only the smallest value, the largest, and the most likely one
- an expert gives exactly these three numbers, e.g. in project estimates
- the density is the simplest shape that uses all three: a triangle

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{2(x - a)}{(b - a)(c - a)}$ for $a \leqslant x \leqslant c$
- $f(x) = \dfrac{2(b - x)}{(b - a)(b - c)}$ for $c \leqslant x \leqslant b$
- $f(x) = 0$ outside $[a, b]$
- the peak is at $c$, and its height is $f(c) = \dfrac{2}{b - a}$: the area of a triangle with base $b - a$ must be 1
- if $c$ is in the middle the triangle is symmetric; if $c$ is closer to $a$, the distribution is right-skewed

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = \dfrac{(x - a)^2}{(b - a)(c - a)}$ for $a \leqslant x \leqslant c$
- $F(x) = 1 - \dfrac{(b - x)^2}{(b - a)(b - c)}$ for $c \leqslant x \leqslant b$
- $F(x) = 0$ for $x < a$ and $F(x) = 1$ for $x > b$
- at the mode, $F(c) = \dfrac{c - a}{b - a}$

### Moments
- $E[X] = \dfrac{a + b + c}{3}$: the plain average of the three parameters
- $\text{Var}(X) = \dfrac{a^2 + b^2 + c^2 - ab - ac - bc}{18}$
- in the symmetric case $c = \dfrac{a + b}{2}$ the mean is $\dfrac{a + b}{2}$ and the variance is $\dfrac{(b - a)^2}{24}$
- the mode is $c$ by construction, and in general it is not equal to the mean: the mean averages all three parameters

Compute $F(0.5)$ for $a = 0$, $b = 2$, $c = 1$ from the picture:
- on $[0, 1]$ the density grows in a straight line from $0$ to the peak $1$
- at $x = 0.5$ the density is $0.5$
- $F(0.5)$ is the area of the small triangle with base $0.5$ and height $0.5$: $\dfrac{0.5 \cdot 0.5}{2} = 0.125$
- and $F(1) = 0.5$: the left half of the big triangle is half of its total area $1$

{% include distribution-calculator.html type="triangular" title="Triangular Distribution Calculator" defaults='{"a":0,"b":2,"c":1,"x":0.5}' %}

### Example
Take $a = 0$, $b = 2$ and mode $c = 1$, the symmetric case. The peak of the density is $f(1) = \dfrac{2}{2 - 0} = 1.0$. On the left half the CDF is $F(x) = x^2 / 2$, so $F(0.5) = 0.125$ and $F(1) = 0.5$: the mode is also the median here. The mean is $E[X] = (0 + 2 + 1) / 3 = 1$ and the variance is $\text{Var}(X) = 1/6 \approx 0.167$, so the standard deviation is about 0.408.

## Relations
- the sum of two independent variables uniform on $[0, 1]$ follows the triangular distribution on $[0, 2]$ with mode 1
- if the mode is at an endpoint, $c = a$ or $c = b$, the density is a right triangle: it only falls, or only rises
- it is the simplest bounded alternative to the [Normal Distribution](Normal_Distribution) in simulations: no values outside $[a, b]$ are possible

## See Also
- [Random Variable](Random_Variable)
- [Normal Distribution](Normal_Distribution)
- [Distributions](Distributions)
