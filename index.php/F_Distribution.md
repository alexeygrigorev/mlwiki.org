---
layout: default
permalink: /F_Distribution
tags:
- probability
- probability-distributions
title: F Distribution
last_updated: 2026-12-25
---
## F Distribution

| | |
| --- | --- |
| **Definition** | The distribution of $F = \dfrac{U / d_1}{V / d_2}$, where $U$ and $V$ are independent chi-squared variables with $d_1$ and $d_2$ degrees of freedom |
| **Parameters** | $d_1 > 0$, $d_2 > 0$, the degrees of freedom |
| **Support** | $x \in [0, \infty)$ |
| **PDF** | $f(x) = \dfrac{\sqrt{\dfrac{(d_1 x)^{d_1} \, d_2^{d_2}}{(d_1 x + d_2)^{d_1 + d_2}}}}{x \, B(d_1/2, \, d_2/2)}$ for $x > 0$ |
| **Mean** | $E[X] = \dfrac{d_2}{d_2 - 2}$ for $d_2 > 2$ |
| **Variance** | $\text{Var}(X) = \dfrac{2 \, d_2^2 \, (d_1 + d_2 - 2)}{d_1 \, (d_2 - 2)^2 \, (d_2 - 4)}$ for $d_2 > 4$ |

The F distribution is the distribution of a ratio of two variances. It is the reference distribution for tests that compare variances: in [ANOVA](ANOVA) the test statistic is a ratio of two mean squares, and when all group means are equal this ratio follows the F distribution. It is named after R. A. Fisher.

[Probability density function](Distribution_Function):
- $f(x) = \dfrac{\sqrt{\dfrac{(d_1 x)^{d_1} \, d_2^{d_2}}{(d_1 x + d_2)^{d_1 + d_2}}}}{x \, B(d_1/2, \, d_2/2)}$ for $x > 0$, and $f(x) = 0$ for $x \leqslant 0$
- $B$ is the beta function
- the distribution is always positive and right-skewed
- $d_1$ is the degrees of freedom of the numerator, $d_2$ of the denominator; the order matters

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = I_{\frac{d_1 x}{d_1 x + d_2}} \left( \dfrac{d_1}{2}, \dfrac{d_2}{2} \right)$ for $x \geqslant 0$, where $I$ is the regularized incomplete beta function
- there is no simpler closed form: values and quantiles are taken from tables or computed by software
- tables usually give the upper tail $1 - F(x)$: the probability of a value at least as large as the observed one, which is what a test needs

### Moments
- $E[X] = \dfrac{d_2}{d_2 - 2}$ for $d_2 > 2$; the mean does not exist for $d_2 \leqslant 2$
- $\text{Var}(X) = \dfrac{2 \, d_2^2 \, (d_1 + d_2 - 2)}{d_1 \, (d_2 - 2)^2 \, (d_2 - 4)}$ for $d_2 > 4$; the variance does not exist for $d_2 \leqslant 4$
- the mean does not depend on $d_1$, and it is always above 1
- as $d_2$ grows, the mean approaches 1 and the distribution concentrates around it

How an $F$ variable is built:
- take $U$ with the [Chi-Squared Distribution](Chi-Squared_Distribution) with $df_1$ degrees of freedom and $V$ with the chi-squared distribution with $df_2$ degrees of freedom, independent
- $X = \dfrac{U / df_1}{V / df_2}$ has the $F$ distribution with parameters $df_1$ and $df_2$
- in ANOVA the $F$ statistic is a ratio of two variance estimates built exactly like this, and its values are taken from tables: for $df_1 = 5$, $df_2 = 10$ the 90% point is $2.52$, i.e. $F(2.52) \approx 0.900$

In R:
- `rf(n, df1, df2)` generates $n$ values, see [Simulation Basics in R](Simulation_Basics_in_R)

<!-- calculator pending component: type=f is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $d_1 = 5$ and $d_2 = 10$. Then $E[X] = 10 / 8 = 1.25$ and $\text{Var}(X) \approx 1.354$. The density at 1 is $f(1) \approx 0.495$, and $F(1) \approx 0.535$: a value below 1 is a bit more likely than a value above 1. The 90% point is 2.52, i.e. $F(2.52) = 0.900$ and $P(X > 2.52) = 0.1$; this is the kind of value read from ANOVA tables. The mode is at 0.5, well below the mean: the distribution is skewed to the right.

## Relations
- it is the distribution of the ratio of two independent [Chi-Squared Distribution](Chi-Squared_Distribution) variables, each divided by its degrees of freedom
- the square of a $t$ variable with $\text{df}$ degrees of freedom follows the F distribution with $(1, \text{df})$ degrees of freedom, see [T Distribution](T_Distribution)
- if $X$ follows $F(d_1, d_2)$, then $1 / X$ follows $F(d_2, d_1)$
- the test statistic of [ANOVA](ANOVA) and of the regression F-test follows it under the null hypothesis

## See Also
- [Chi-Squared Distribution](Chi-Squared_Distribution)
- [T Distribution](T_Distribution)
- [ANOVA](ANOVA)
