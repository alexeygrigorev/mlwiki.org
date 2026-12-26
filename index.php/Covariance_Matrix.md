---
layout: default
permalink: /Covariance_Matrix
tags:
- statistics
- linear-algebra
title: Covariance Matrix
---

## Covariance Matrix
Let $\mathbf X = (\mathbf a_1, \ ... \ , \mathbf a_n)$

The covariance matrix $C$ represents pair-vise Covariances between each $\mathbf a_i$ and $\mathbf a_j$:
- $C_{ij} = \text{cov}(\mathbf a_i, \mathbf a_j)$

Usual way to compute is
- given that $\mathbf a_i$ are columns of $\mathbf X$:
- $C = \cfrac{1}{n-1}\mathbf X^T \mathbf X$

## Properties
- symmetric: $C_{ij} = C_{ji}$
- diagonal entries are variances: $C_{ii} = $ var$(\mathbf a_i) \geq 0$
- positive semidefinite: $\mathbf w^T C \mathbf w = $ var$(\mathbf w^T \mathbf a) \geq 0$

## Worked Example
Three observations: $x = (1, 2, 3)$, $y = (2, 4, 5)$.
- means: $\bar x = 2$, $\bar y = 11/3$
- var$(x) = (1 + 0 + 1)/2 = 1$
- cov$(x, y) = ((-1)(-5/3) + 0 \cdot (1/3) + 1 \cdot (4/3))/2 = (5/3 + 4/3)/2 = 3/2$
- var$(y) = (25/9 + 1/9 + 16/9)/2 = 7/3$
- $C = \begin{pmatrix} 1 & 3/2 \\\\ 3/2 & 7/3 \end{pmatrix}$


{% include linear-algebra-explorer.html title="Sample Covariance Explorer" example="the three observations x = (1,2,3) and y = (2,4,5)" %}

## Applications
- [PCA](Singular_Value_Decomposition): eigenvectors of $C$ are the directions of largest variance
- portfolio risk: variance of a portfolio is $\mathbf w^T C \mathbf w$ for weights $\mathbf w$
- Mahalanobis distance: distance measured with $C^{-1}$, in standard deviation units

## See Also
- [Positive-Definite Matrices](Positive-Definite_Matrices)
- [Symmetric Matrices](Symmetric_Matrices)
- [Eigenvalues and Eigenvectors](Eigenvalues_and_Eigenvectors)
- [Singular Value Decomposition](Singular_Value_Decomposition)

- [Multivariate Normal Distribution](Multivariate_Normal_Distribution)
## Sources
- http://www.math.uchicago.edu/~may/VIGRE/VIGRE2009/REUPapers/Mei.pdf
