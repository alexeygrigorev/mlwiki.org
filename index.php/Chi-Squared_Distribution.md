---
layout: default
permalink: /Chi-Squared_Distribution
tags:
- distributions
- statistics
title: Chi-Squared Distribution
---

## Chi-Squared Distribution

| | |
| --- | --- |
| **Definition** | The distribution of $X = Z_1^2 + \dots + Z_k^2$, where $Z_1, \dots, Z_k$ are independent standard normal variables |
| **Parameter** | $k > 0$, the degrees of freedom (df) |
| **Support** | $x \in [0, \infty)$ |
| **PDF** | $f(x) = \dfrac{x^{k/2 - 1} e^{-x/2}}{2^{k/2} \Gamma(k/2)}$ for $x > 0$ |
| **Mean** | $E[X] = k$ |
| **Variance** | $\text{Var}(X) = 2k$ |

- always positive 
- typically right-skewed 
- one param: $\text{df}$

<img src="http://habrastorage.org/files/936/3c9/506/9363c9506c8f4953973be84906eb1e6a.png" alt="Image">


- when df becomes larger, the center moves, i.e. the mean value grows as well
- mean = df
- variability increases as df increases 
- shape becomes less skewed, more symmetric 
- for [Chi-Squared tests](Chi-Squared_Tests) typically need only upper-tail values


Visualization 
- http://homepage.stat.uiowa.edu/~mbognar/applets/chisq.html

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = \cfrac{\gamma(\text{df}/2, \ x/2)}{\Gamma(\text{df}/2)}$ for $x \geqslant 0$, where $\gamma$ is the lower incomplete gamma function
- for [Chi-Squared tests](Chi-Squared_Tests) usually only the upper tail $1 - F(x)$ is needed, and its values are taken from tables

{% include distribution-calculator.html type="chiSquare" title="Chi-Squared Distribution Calculator" defaults='{"df":4,"x":5}' %}

## Relations
- it is the distribution of the sum of $\text{df}$ independent squared standard normal variables: $\chi^2 = Z_1^2 + \ldots + Z_{\text{df}}^2$
- it is a special case of the gamma distribution, with shape $\text{df}/2$ and scale 2
- the sample variance of a normal sample follows it in rescaled form: $(n - 1) s^2 / \sigma^2$ has the chi-squared distribution with $n - 1$ degrees of freedom

## Probability Density Function
For $x \geqslant 0$ and $k = \text{df}$ degrees of freedom:

$f(x) = \cfrac{1}{2^{k/2} \, \Gamma(k/2)} \, x^{k/2 - 1} e^{-x/2}$

$f(x) = 0$ for $x < 0$. $\Gamma$ is the gamma function.

## Worked example
- $\text{df} = 4$: $\mathbb{E}[X] = 4$, $\text{Var}(X) = 8$, $\sigma = \sqrt{8} \approx 2.83$
- $P(X \leqslant 6) \approx 0.80$
- upper 5% point is 9.49: $P(X \leqslant 9.49) \approx 0.95$

## See also
- [Chi-Squared Tests](Chi-Squared_Tests)
- [Normal Distribution](Normal_Distribution)
- [T Distribution](T_Distribution)

## Sources
- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)
