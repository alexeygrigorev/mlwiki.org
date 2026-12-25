---
layout: default
permalink: /Geometric_Distribution
tags:
- distributions
- probability
title: Geometric Distribution
---
## Geometric Distribution
The geometric distribution is the [distribution](Distribution) of the number of trials needed to get the first success in a sequence of independent Bernoulli trials with success [probability](Probability) $p$.

Run a series of trials where the probability of the event $A$ is $p$, so the probability of not seeing $A$ is $q = 1 - p$, and let the [random variable](Random_Variable) $X$ be the number of the trial on which $A$ first occurs. Then
- $P(X = k) = q^{k - 1} p$ for $k = 1, 2, \dots$ — $k - 1$ failures, then a success

Example: roll a die until the first 1 appears, $p = 1/6$. The probability that it takes exactly three rolls is $P(X = 3) = (5/6)^2 \cdot (1/6) = 25/216 \approx 0.116$.



Typical questions:
- How long should we flip a coin until we get head?
- How many times we roll a dice until we get 1?


## [Cumulative Distribution Function](Cumulative_Distribution_Function)
Suppose the event did not occur in the $(k-1)$-th trial, but occurred in the $k$-th trial. Then by the [multiplication theorem for independent events](Chain_and_Sum_Rules_in_Probability#multiplication-theorem-of-probabilities) we have the following [distribution function](Distribution_Function):

$P(X = k) = q^{k - 1} p$

Thus, for each $k = 0, 1, 2, ...$ we obtain a geometric progression, where $p$ is the first term and $q$ is the common ratio:

$p, qp, q^2 p, ..., q^{k - 1} p, ...$

## Moments
- $E[X] = \cfrac{p}{1 - p}$
- $\text{Var}[X] = \cfrac{q}{p^2}$


## See Also
- [Hypergeometric Distribution](Hypergeometric_Distribution)
- [Negative Binomial Distribution](Negative_Binomial_Distribution) - general case of Geometric distribution

## Sources
- Gmurman V.E., Probability Theory and Mathematical [Statistics](Statistics) -- 9th edition. Moscow: Vyssh. shk., 2003.
- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)
