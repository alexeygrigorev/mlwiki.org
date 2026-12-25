---
layout: default
permalink: /Multivariate_Normal_Distribution
tags:
- probability
- probability-distributions
title: Multivariate Normal Distribution
last_updated: 2026-12-25
---
## Multivariate Normal Distribution

| | |
| --- | --- |
| **Definition** | The distribution of a random vector $\mathbf{X} = (X_1, \dots, X_k)$ such that every linear combination of its components is normal |
| **Parameters** | $\boldsymbol{\mu} \in \mathbb{R}^k$ mean vector, $\Sigma$ a $k \times k$ positive definite covariance matrix |
| **Support** | $\mathbf{x} \in \mathbb{R}^k$ |
| **PDF** | $f(\mathbf{x}) = \dfrac{1}{(2 \pi)^{k / 2} (\det \Sigma)^{1 / 2}} \exp\left(-\dfrac{1}{2} (\mathbf{x} - \boldsymbol{\mu})^T \Sigma^{-1} (\mathbf{x} - \boldsymbol{\mu})\right)$ |
| **Mean** | $E[\mathbf{X}] = \boldsymbol{\mu}$ |
| **Variance** | $\text{Var}(\mathbf{X}) = \Sigma$, the covariance matrix |

- the [Normal Distribution](Normal_Distribution) for a vector instead of a single value
- $\mathbf{X} \sim \mathcal{N}(\boldsymbol{\mu}, \Sigma)$
- each component $X_i$ is normal on its own, and the components can be correlated
- $\boldsymbol{\mu}$ is the center, $\Sigma$ has the variances on the diagonal and the covariances outside it
- the density exists when $\Sigma$ is positive definite
- points with the same density form ellipses for $k = 2$, ellipsoids for larger $k$

[Probability density function](Distribution_Function):
- $f(\mathbf{x}) = \dfrac{1}{(2 \pi)^{k / 2} (\det \Sigma)^{1 / 2}} \exp\left(-\dfrac{1}{2} (\mathbf{x} - \boldsymbol{\mu})^T \Sigma^{-1} (\mathbf{x} - \boldsymbol{\mu})\right)$
- for $k = 1$ this is the density of the [Normal Distribution](Normal_Distribution) with mean $\mu$ and variance $\sigma^2$
- for $k = 2$, with correlation $\rho$ and $\sigma_X = \sigma_Y = 1$ and means $0$: $f(x, y) = \dfrac{1}{2 \pi \sqrt{1 - \rho^2}} \exp\left(-\dfrac{x^2 - 2 \rho x y + y^2}{2 (1 - \rho^2)}\right)$
- if the components are uncorrelated, then they are independent, and the density is the product of the one-dimensional densities

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(\mathbf{x}) = P(X_1 \leqslant x_1, \dots, X_k \leqslant x_k)$
- there is no closed form for $F$
- $F(\mathbf{x})$ is the integral of the density over the rectangle $(-\infty, x_1] \times \dots \times (-\infty, x_k]$, and it is computed numerically

### Moments
- $E[\mathbf{X}] = \boldsymbol{\mu}$, that is $E[X_i] = \mu_i$ for each component
- $\text{Var}(\mathbf{X}) = \Sigma$, that is $\Sigma_{ij} = \text{Cov}(X_i, X_j)$
- every linear combination $\mathbf{a}^T \mathbf{X}$ is normal with mean $\mathbf{a}^T \boldsymbol{\mu}$ and variance $\mathbf{a}^T \Sigma \mathbf{a}$

<!-- calculator pending component: type=multivariateNormal is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
The bivariate case, $\boldsymbol{\mu} = (0, 0)$ and $\Sigma = \begin{pmatrix} 1 & 0.5 \\\\ 0.5 & 1 \end{pmatrix}$, so $\rho = 0.5$.

Compute $f(0, 0)$ step by step:
- $\det \Sigma = 1 - 0.5^2 = 0.75$
- at $(0, 0)$ the exponent is $0$, so only the constant remains
- $f(0, 0) = \dfrac{1}{2 \pi \sqrt{0.75}} \approx \dfrac{1}{5.44} \approx 0.184$
- and $f(1, 1) \approx 0.0944$: the point $(1, 1)$ is further from the center, along the direction of the correlation
- each component on its own is standard normal

## Relations
- each component $X_i$ has the [Normal Distribution](Normal_Distribution) with mean $\mu_i$ and variance $\Sigma_{ii}$: these are the marginal distributions
- every linear combination of the components is normal
- if $\mathbf{Z}$ is a vector of independent standard normal variables, $A$ is a matrix and $\boldsymbol{\mu}$ is a vector, then $A \mathbf{Z} + \boldsymbol{\mu}$ is multivariate normal with mean $\boldsymbol{\mu}$ and covariance $A A^T$
- $(\mathbf{X} - \boldsymbol{\mu})^T \Sigma^{-1} (\mathbf{X} - \boldsymbol{\mu})$ has the [Chi-Squared Distribution](Chi-Squared_Distribution) with $k$ degrees of freedom

## See Also
- [Normal Distribution](Normal_Distribution)
- [Chi-Squared Distribution](Chi-Squared_Distribution)
- [Random Variable](Random_Variable)
