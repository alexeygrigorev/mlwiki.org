---
layout: default
permalink: /Orthogonality
tags:
- mathematics
title: Orthogonality
---
## Orthogonality

There are several definitions of *orthogonality*:
- Two Euclidean vectors are *orthogonal* if they are perpendicular, i.e., they form a right angle.
- Two vectors, $\mathbf x$ and $\mathbf y$ are *orthogonal* if their [Inner Product](Inner_Product) $\mathbf x^T \mathbf y = 0$ This relationship is denoted $\mathbf x \, \bot \, \mathbf y$: [Vector Orthogonality](Vector_Orthogonality)
- Two [Vector Subspaces](Vector_Subspaces) are *orthogonal* if each vector from one subspace is orthogonal to each vector of another subspace: [Space Orthogonality](Space_Orthogonality)
- Two [Functions](Functions) are orthogonal if their [inner product](Dot_Product) is 0: [Orthogonal Functions](Orthogonal_Functions)


## Worked Example
$\mathbf x = \begin{bmatrix} 1 \\\\ 2 \end{bmatrix}$, $\mathbf y = \begin{bmatrix} 2 \\\\ -1 \end{bmatrix}$
- $\mathbf x^T \mathbf y = 1 \cdot 2 + 2 \cdot (-1) = 0$
- $\mathbf x \; \bot \; \mathbf y$

$\mathbf z = \begin{bmatrix} 1 \\\\ 1 \end{bmatrix}$
- $\mathbf x^T \mathbf z = 1 + 2 = 3 \ne 0$
- not orthogonal

## Applications
- Gram-Schmidt: build an orthogonal set from a given set of vectors
- [Projection onto Subspaces](Projection_onto_Subspaces): the error $\mathbf e$ is orthogonal to the subspace, this gives the equations for the projection
- [Fourier Transformation](Fourier_Transformation): basis functions are orthogonal, each coefficient is one inner product

## See Also
- [Vector Orthogonality](Vector_Orthogonality)
- [Space Orthogonality](Space_Orthogonality)
- [Orthogonal Functions](Orthogonal_Functions)
- [Orthogonal Matrices](Orthogonal_Matrices)
- [Dot Product](Dot_Product)


## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
- http://en.wikipedia.org/wiki/Orthogonality
