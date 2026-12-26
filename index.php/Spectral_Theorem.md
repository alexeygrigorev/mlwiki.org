---
layout: default
permalink: /Spectral_Theorem
tags:
- linear-algebra
title: Spectral Theorem
last_updated: 2026-12-25
---
## Spectral Theorem
Spectral Theorem is also sometimes called Principal Axis Theorem
- In [Linear Algebra](Linear_Algebra) a Spectrum is a set of [Eigenvectors](Eigenvalues_and_Eigenvectors) of a [matrix](Matrix) 


*Theorem*:
- Every [Symmetric Matrix](Symmetric_Matrices) can be factorized as $A = Q \Lambda Q^T$
- with real eigenvalues $\Lambda$ and orthonormal eigenvectors in the columns of $Q$


The factorization is [Eigendecomposition](Eigendecomposition)
- Spectral Theorem is a special case for symmetric matrices
- See the proof in the Symmetric Matrices article


### Sum of [Rank One](Outer_Product) Matrices
We can look differently at the results of Eigendecomposition of $A$ 

- $A = Q \Lambda Q^T = \begin{bmatrix} \vert  & & \vert \\\\ \vert\mathbf q_1 & \cdots & \mathbf q_n \\\\ \vert  & & \vert \\\\ \vert\end{bmatrix} \begin{bmatrix} \lambda_1 & &  \\\\ & \ddots &  \\\\ & & \lambda_n  \\\\ \end{bmatrix} \begin{bmatrix} - & \mathbf q_1^T & - \\\\ & \vdots & \\\\ - & \mathbf q_n^T & - \\\\ \end{bmatrix}$
- can represent it as $A = Q \Lambda Q^T = \sum \lambda_i \mathbf q_i  \mathbf q_i^T$ - sum of [Outer Product](Outer_Product)s
- each of these outer products can be seen as a Projection Matrix
- a projection matrix is $P_i = \cfrac{\mathbf q_i \mathbf q_i^T}{\|  \mathbf q_i \|^2} = \mathbf q_i \mathbf q_i^T$
- so symmetric matrix can be represented as a combination of mutually orthogonal projection matrices


## Worked Example
$A = \begin{bmatrix} 2 & 1 \\\\ 1 & 2 \end{bmatrix}$ (symmetric)
- $\lambda_1 = 3$, eigenvector $\begin{bmatrix} 1 \\\\ 1 \end{bmatrix}$
- $\lambda_2 = 1$, eigenvector $\begin{bmatrix} 1 \\\\ -1 \end{bmatrix}$
- normalize: $\mathbf q_1 = \cfrac{1}{\sqrt 2} \begin{bmatrix} 1 \\\\ 1 \end{bmatrix}$, $\mathbf q_2 = \cfrac{1}{\sqrt 2} \begin{bmatrix} 1 \\\\ -1 \end{bmatrix}$
- $Q = \cfrac{1}{\sqrt 2} \begin{bmatrix} 1 & 1 \\\\ 1 & -1 \end{bmatrix}$, $\Lambda = \begin{bmatrix} 3 & 0 \\\\ 0 & 1 \end{bmatrix}$
- $Q \Lambda Q^T = \cfrac{1}{2} \begin{bmatrix} 1 & 1 \\\\ 1 & -1 \end{bmatrix} \begin{bmatrix} 3 & 0 \\\\ 0 & 1 \end{bmatrix} \begin{bmatrix} 1 & 1 \\\\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 2 & 1 \\\\ 1 & 2 \end{bmatrix} = A$

## Computation
For symmetric $A$:
- eigenvalues from $\det(A - \lambda I) = 0$
- eigenvectors from $(A - \lambda I) \mathbf x = \mathbf 0$, one eigenvalue at a time
- normalize each eigenvector, put them in columns of $Q$
- eigenvalues go to the diagonal of $\Lambda$, in the same order
- $A = Q \Lambda Q^T$, and $Q^{-1} = Q^T$ (columns of $Q$ are orthonormal)



{% include linear-algebra-explorer.html title="Spectral Components Explorer" example="A = [2,1; 1,2] with eigenvalues 3 and 1" %}

## Applications
[Principal Component Analysis](Principal_Component_Analysis)
- The Spectral Theorem guarantees that we will find an orthogonal basis in PCA
- Because the [Covariance Matrix](Covariance_Matrix) $C = \cfrac{1}{n - 1} X^T X$ is symmetric and [Positive-Definite](Positive-Definite_Matrices)

## See Also
- [Eigendecomposition](Eigendecomposition)
- [Symmetric Matrices](Symmetric_Matrices)
- [Singular Value Decomposition](Singular_Value_Decomposition)
- [Orthogonal Matrices](Orthogonal_Matrices)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
