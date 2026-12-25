---
layout: default
permalink: /Wishart_Distribution
tags:
- probability
- probability-distributions
title: Wishart Distribution
last_updated: 2026-12-25
---
## Wishart Distribution

| | |
| --- | --- |
| **Definition** | The distribution of the matrix $\mathbf{X} = \sum_{i=1}^{n} \mathbf{g}_i \mathbf{g}_i^T$, where the $\mathbf{g}_i$ are independent $p$-dimensional normal vectors with covariance matrix $\mathbf{V}$ |
| **Parameters** | $n$, the degrees of freedom ($n \geqslant p$ for the density); $\mathbf{V}$, a $p \times p$ symmetric positive-definite scale matrix |
| **Support** | $\mathbf{X}$ a $p \times p$ symmetric positive-definite matrix |
| **PDF** | $f(\mathbf{X}) = \dfrac{\lvert \mathbf{X} \rvert^{(n - p - 1) / 2} \, e^{-\frac{1}{2} \text{tr}(\mathbf{V}^{-1} \mathbf{X})}}{2^{np / 2} \lvert \mathbf{V} \rvert^{n / 2} \, \Gamma_p \left( \dfrac{n}{2} \right)}$ |
| **Mean** | $E[\mathbf{X}] = n \mathbf{V}$ |
| **Variance** | $\text{Var}(X_{ij}) = n \left( v_{ij}^2 + v_{ii} v_{jj} \right)$ for each entry |

- a distribution over matrices, not over numbers
- it is the multivariate generalization of the [Chi-Squared Distribution](Chi-Squared_Distribution)
- notation: $\mathbf{X} \sim W_p(\mathbf{V}, n)$

The Wishart distribution is a probability distribution over symmetric positive-definite matrices. It arises as the distribution of the sample covariance matrix of a sample from a multivariate normal distribution: if $\mathbf{g}_1, \dots, \mathbf{g}_n$ are independent normal vectors with covariance matrix $\mathbf{V}$, then $\sum_i \mathbf{g}_i \mathbf{g}_i^T$ follows the Wishart distribution. In practice the density itself is rarely computed; the distribution is used through its moments.

[Probability density function](Distribution_Function):
- $f(\mathbf{X}) = \dfrac{\lvert \mathbf{X} \rvert^{(n - p - 1) / 2} \, e^{-\frac{1}{2} \text{tr}(\mathbf{V}^{-1} \mathbf{X})}}{2^{np / 2} \lvert \mathbf{V} \rvert^{n / 2} \, \Gamma_p \left( \dfrac{n}{2} \right)}$
- $\lvert \mathbf{X} \rvert$ is the determinant and $\text{tr}$ is the trace
- $\Gamma_p$ is the multivariate gamma function: $\Gamma_p(a) = \pi^{p (p - 1) / 4} \prod_{j=1}^{p} \Gamma \left( a - \dfrac{j - 1}{2} \right)$
- the density is defined for $n \geqslant p$; for $n < p$ the matrix is singular and there is no density

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
There is no closed form for the CDF of a random matrix, and probabilities of regions are not computed directly. The distribution is used through its density and its moments, which are simple.

### Moments
- $E[\mathbf{X}] = n \mathbf{V}$
- $\text{Var}(X_{ij}) = n \left( v_{ij}^2 + v_{ii} v_{jj} \right)$
- for a diagonal entry this gives $\text{Var}(X_{ii}) = 2 n \, v_{ii}^2$

Compute the example step by step:
- $E[W] = n V$: with $n = 4$ and $V = I$ this is $4 I$, so $E[W_{11}] = 4$
- $\text{Var}(W_{ij}) = n (V_{ij}^2 + V_{ii} V_{jj})$: for $i = j = 1$ and $V = I$ it is $4 \cdot (1 + 1) = 8$
- so even without the density, the first two moments of every entry are known in closed form

<!-- calculator pending component: type=wishart is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
Take $p = 2$, $n = 4$ and $\mathbf{V} = \mathbf{I}$, the identity matrix.
- $E[\mathbf{W}] = n \mathbf{V} = 4 \mathbf{I} = \begin{pmatrix} 4 & 0 \\\\ 0 & 4 \end{pmatrix}$
- $\text{Var}(W_{11}) = 2n = 8$

The density exists for this case, but it is not evaluated by hand: the distribution is used through these moments.

## Relations
- for $p = 1$ and $\mathbf{V} = \sigma^2$ it is $\sigma^2$ times a [Chi-Squared Distribution](Chi-Squared_Distribution) variable with $n$ degrees of freedom
- it is the distribution of the sample covariance matrix (times $n$) of a multivariate normal sample
- the sum of independent Wishart matrices with the same scale matrix $\mathbf{V}$ is also Wishart, with the degrees of freedom added
- the inverse of a Wishart matrix follows the inverse Wishart distribution, the conjugate prior for a covariance matrix

## See Also
- [Chi-Squared Distribution](Chi-Squared_Distribution)
- [Normal Distribution](Normal_Distribution)
- [Gamma Function](Gamma_Function)
- [random variable](Random_Variable)
