---
layout: default
permalink: /Trace_(Matrix)
tags:
- linear-algebra
title: Trace (Matrix)
---

## Trace (Matrix)

| | |
| --- | --- |
| **Definition** | $\text{tr}(A) = \sum_i a_{ii}$: the sum of the diagonal elements of a square matrix $A$ |
| **Linearity** | $\text{tr}(A + B) = \text{tr}(A) + \text{tr}(B)$, $\text{tr}(cA) = c \cdot \text{tr}(A)$ |
| **Cyclic property** | $\text{tr}(AB) = \text{tr}(BA)$ |
| **Eigenvalues** | $\text{tr}(A) = \lambda_1 + \dots + \lambda_n$ for the eigenvalues $\lambda_i$ of $A$ |


Properties:

Why 

$\text{tr}(V U^T) = \sum_{ij} v_{ij} u_{ij}$ when $V$ and $U$ are both $m \times n$

$J = 0.5 \text{tr}\Big( (A - UV^T)^T \, (A - UV^T) \Big) = \text{tr}\Big( AA^T - 2 A U V^T + U V^T V U^T \Big) = 0.5 \text{tr} (AA^T) - \text{tr}(A U V^T) + 0.5 \text{tr}(U V^T V U^T)$

## See Also
- [Eigenvalues and Eigenvectors](Eigenvalues_and_Eigenvectors)
- [Frobenius Norm](Frobenius_Norm)
- [Determinants](Determinants)
- [Matrix Multiplication](Matrix_Multiplication)
