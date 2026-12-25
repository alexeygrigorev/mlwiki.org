---
layout: default
permalink: /Dirichlet_Distribution
tags:
- probability
- probability-distributions
title: Dirichlet Distribution
last_updated: 2026-12-25
---
## Dirichlet Distribution

| | |
| --- | --- |
| **Definition** | A distribution over probability vectors: vectors of $K$ positive numbers that sum to 1 |
| **Parameters** | $\boldsymbol\alpha = (\alpha_1, \dots, \alpha_K)$, $\alpha_i > 0$, $K \geqslant 2$ |
| **Support** | $x_i > 0$ with $\sum_i x_i = 1$ (the simplex) |
| **PDF** | $f(x_1, \dots, x_K) = \dfrac{\Gamma(\alpha_0)}{\prod_i \Gamma(\alpha_i)} \prod_i x_i^{\alpha_i - 1}$, where $\alpha_0 = \sum_i \alpha_i$ |
| **Mean** | $E[X_i] = \dfrac{\alpha_i}{\alpha_0}$ |
| **Variance** | $\text{Var}(X_i) = \dfrac{\alpha_i \, (\alpha_0 - \alpha_i)}{\alpha_0^2 \, (\alpha_0 + 1)}$ |

- a distribution over distributions: a draw is not a number but a whole probability vector
- the vector is the set of probabilities of a [Multinomial Distribution](Multinomial_Distribution)
- used as a prior for such vectors: after seeing counts, the counts are added to the parameters

[Probability density function](Distribution_Function):
- $f(x_1, \dots, x_K; \boldsymbol\alpha) = \cfrac{1}{B(\boldsymbol\alpha)} \prod_{i=1}^{K} x_i^{\alpha_i - 1}$
- where $B(\boldsymbol\alpha) = \cfrac{\prod_i \Gamma(\alpha_i)}{\Gamma(\alpha_0)}$ is the multivariate beta function and $\alpha_0 = \sum_i \alpha_i$
- only $K - 1$ components are free: the last one is fixed by the sum
- larger $\alpha_i$ pull the vector towards larger $x_i$; if all $\alpha_i = 1$, the distribution is uniform over the simplex
- if all $\alpha_i < 1$, the density concentrates near the corners of the simplex: one component takes almost all of the mass

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- there is no scalar CDF: this distribution does not live on the real line
- it lives on the simplex $x_1 + \dots + x_K = 1$, $x_i \geqslant 0$
- probabilities of regions are integrals of the density over parts of the simplex, and they are computed numerically

### Moments
- $E[X_i] = \dfrac{\alpha_i}{\alpha_0}$
- $\text{Var}(X_i) = \dfrac{\alpha_i \, (\alpha_0 - \alpha_i)}{\alpha_0^2 \, (\alpha_0 + 1)}$
- the components are negatively correlated: if one component grows, the others must shrink, because they sum to 1
- $\alpha_0$ works as a count of pseudo-observations: the larger it is, the smaller the variance
- $E[\ln X_i] = \psi(\alpha_i) - \psi(\alpha_0)$, where $\psi$ is the digamma function

Compute the example step by step:
- the constant is $\dfrac{\Gamma(2 + 2 + 2)}{\Gamma(2) \Gamma(2) \Gamma(2)} = \dfrac{120}{1} = 120$
- at $(0.2, 0.3, 0.5)$: $f = 120 \cdot 0.2 \cdot 0.3 \cdot 0.5 = 120 \cdot 0.03 = 3.6$

{% include distribution-calculator.html type="dirichlet" title="Dirichlet Distribution Calculator" defaults='{"alphas":"2, 2, 2","point":"0.2, 0.3, 0.5"}' %}

### Example
Take $K = 3$ and $\boldsymbol\alpha = (2, 2, 2)$. Then $\alpha_0 = 6$ and the normalizing constant is $\dfrac{\Gamma(6)}{\Gamma(2)^3} = 120$. The density at $(0.2, 0.3, 0.5)$ is $120 \cdot 0.2 \cdot 0.3 \cdot 0.5 = 3.6$ (a density, not a probability, so it can be larger than 1). Each component has the same mean: $E[X_i] = 2 / 6 = 1/3$, and the same variance: $\text{Var}(X_i) = \dfrac{2 \cdot 4}{36 \cdot 7} \approx 0.032$.

## Relations
- it is a conjugate prior for the [Multinomial Distribution](Multinomial_Distribution): the posterior has the same form, with the observed counts added to $\boldsymbol\alpha$
- Latent Dirichlet Allocation models term-topic probabilities and topic-document probabilities with Dirichlet distributions, see [Topic Models](Topic_Models)
- it is used for smoothing in language models: Dirichlet prior smoothing, see [Smoothing for Language Models](Smoothing_for_Language_Models)
- for $K = 2$ it is the beta distribution
- one component on its own, $X_i$, follows the beta distribution with parameters $\alpha_i$ and $\alpha_0 - \alpha_i$

## See Also
- [Multinomial Distribution](Multinomial_Distribution)
- [Random Variable](Random_Variable)
- [Topic Models](Topic_Models)
