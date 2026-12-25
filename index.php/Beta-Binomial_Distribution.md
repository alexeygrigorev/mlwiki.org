---
layout: default
permalink: /Beta-Binomial_Distribution
tags:
- probability
- probability-distributions
title: Beta-Binomial Distribution
last_updated: 2026-12-25
---
## Beta-Binomial Distribution

| | |
| --- | --- |
| **Definition** | The [Binomial Distribution](Binomial_Distribution) where the success probability $p$ is not fixed, but is itself drawn from a beta distribution |
| **Parameters** | $n \in \{0, 1, 2, \dots\}$, the number of trials; $\alpha > 0$ and $\beta > 0$, the parameters of the beta distribution for $p$ |
| **Support** | $x \in \{0, 1, \dots, n\}$ |
| **PMF** | $P(X = x) = \dbinom{n}{x} \dfrac{B(x + \alpha, \, n - x + \beta)}{B(\alpha, \beta)}$ |
| **Mean** | $E[X] = \dfrac{n \alpha}{\alpha + \beta}$ |
| **Variance** | $\text{Var}(X) = \dfrac{n \alpha \beta (\alpha + \beta + n)}{(\alpha + \beta)^2 (\alpha + \beta + 1)}$ |

- discrete distribution on $0, 1, \dots, n$
- wider than the binomial distribution with the same mean: it is overdispersed
- $B$ is the beta function

The beta-binomial distribution is a discrete probability distribution for the number of successes in $n$ trials, where the success probability is not the same for all groups of trials. First a value of $p$ is drawn from a beta distribution with parameters $\alpha$ and $\beta$, and then the count follows a [Binomial Distribution](Binomial_Distribution) with this $p$. It is used when the trials are grouped and each group has its own $p$.

Probability mass function:
- $P(X = x) = \dbinom{n}{x} \dfrac{B(x + \alpha, \, n - x + \beta)}{B(\alpha, \beta)}$ for $x = 0, 1, \dots, n$
- $B(a, b) = \dfrac{\Gamma(a) \, \Gamma(b)}{\Gamma(a + b)}$ is the beta function

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(k) = P(X \leqslant k) = \sum_{i=0}^{k} \dbinom{n}{i} \dfrac{B(i + \alpha, \, n - i + \beta)}{B(\alpha, \beta)}$
- there is no shorter closed form used in practice, so it is computed from this sum

### Moments
- $E[X] = \dfrac{n \alpha}{\alpha + \beta} = n p$ with $p = \dfrac{\alpha}{\alpha + \beta}$, the mean of the beta distribution
- $\text{Var}(X) = \dfrac{n \alpha \beta (\alpha + \beta + n)}{(\alpha + \beta)^2 (\alpha + \beta + 1)} = n p (1 - p) \cdot \dfrac{\alpha + \beta + n}{\alpha + \beta + 1}$
- the factor $\dfrac{\alpha + \beta + n}{\alpha + \beta + 1}$ is larger than 1, so the variance is always larger than the binomial variance $n p (1 - p)$

Compute $P(X = 0)$ for $n = 10$, $\alpha = \beta = 2$ step by step:
- $P(X = 0) = \dfrac{B(\alpha, \beta + n)}{B(\alpha, \beta)} = \dfrac{B(2, 12)}{B(2, 2)}$
- $B(2, 12) = \dfrac{1! \cdot 11!}{13!} = \dfrac{1}{12 \cdot 13} = \dfrac{1}{156}$, and $B(2, 2) = \dfrac{1! \cdot 1!}{3!} = \dfrac{1}{6}$
- thus $P(X = 0) = \dfrac{6}{156} = \dfrac{1}{26} \approx 0.0385$

{% include distribution-calculator.html type="betaBinomial" title="Beta-Binomial Distribution Calculator" defaults='{"n":10,"alpha":2,"beta":2,"x":5}' %}

### Example
Take $n = 10$, $\alpha = 2$ and $\beta = 2$, so $p = 0.5$ on average.
- $P(X = 0) = \dfrac{B(2, 12)}{B(2, 2)} = \dfrac{1}{26} \approx 0.0385$
- $P(X = 5) \approx 0.126$
- $E[X] = 5$
- $\text{Var}(X) = \dfrac{10 \cdot 2 \cdot 2 \cdot (4 + 10)}{16 \cdot 5} = 7$

The mean is the same as for the binomial distribution with $p = 0.5$, but the variance is 7 instead of 2.5: extreme counts like 0 or 10 are much more likely. This extra variance is the overdispersion.

## Relations
- it is the [Binomial Distribution](Binomial_Distribution) mixed over a beta-distributed $p$
- the beta distribution is the conjugate prior for the binomial $p$, so the beta-binomial distribution is the posterior predictive distribution for the count
- for $\alpha = \beta = 1$ it is the discrete uniform distribution on $0, 1, \dots, n$: every count has probability $\dfrac{1}{n + 1}$
- as $\alpha + \beta \to \infty$ with $\dfrac{\alpha}{\alpha + \beta}$ fixed, $p$ concentrates at one value and it becomes the [Binomial Distribution](Binomial_Distribution)

## See Also
- [Binomial Distribution](Binomial_Distribution)
- [Bernoulli Distribution](Bernoulli_Distribution)
- [Gamma Function](Gamma_Function)
- [random variable](Random_Variable)
