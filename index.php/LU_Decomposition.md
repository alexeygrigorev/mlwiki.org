---
layout: default
permalink: /LU_Decomposition
tags:
- linear-algebra
- matrix-decomposition
title: LU Decomposition
---
## $LU$ Factorization
This is the simplest factorization that can be seen as a by-product of [Gaussian Elimination](Gaussian_Elimination)

When we do elimination, we have some elimination matrices: 
- $E_1 \cdots E_k A = U$, where $E_1 \cdots E_k$ are elimination matrices for each elimination step 
- Let $E = E_1 \cdots E_k$


### $LU$
- $E_1 \cdots E_k \ A = U$
- or $EA = U$
- let $L = E^{-1}$, so we have $A = LU$
- $U$ is upper-triangular by construction - because we eliminate all elements down the main diagonal
- $L$ is lower-triangular 

$L$
- $L = E^{-1} = (E_1 \cdots E_k)^{-1} = E_k^{-1} \cdots E_1^{-1}$
- $E_i$ have zeros up the diagonal, so when we inverse them, they become lower-diagonal 
- when we multiply a bunch of lower-diagonal matrices, we get a lower-diagonal [matrix](Matrix)


[Permutation Matrices](Permutation_Matrices)
- What if we need to permute some rows during the elimination?
- Then we have $EPA = U$ or $PA = LU$


### $LDU$
We can go further and obtain factorization $A = LU = LDU^*$, where $D$ is diagonal. I.e. we factorize $U = DU^*$

## Worked Example
- $A = \begin{bmatrix} 1 & 2 & 1\\\\ 3 & 8 & 1\\\\ 0 & 4 & 1 \end{bmatrix}$

Forward elimination (from [Gaussian Elimination](Gaussian_Elimination)):
- $\begin{bmatrix} \boxed 1 & 2 & 1\\\\ 0 & \boxed 2 & -2\\\\ 0 & 4 & 1 \end{bmatrix} \sim \begin{bmatrix} \boxed 1 & 2 & 1\\\\ 0 & \boxed 2 & -2\\\\ 0 & 0 & \boxed 5 \end{bmatrix}$

The matrix is now in the upper-triangular form $U$

- multipliers: $3$ (row 2) and $2$ (row 3), they go into $L$: $L = \begin{bmatrix} 1 & 0 & 0 \\\\ 3 & 1 & 0 \\\\ 0 & 2 & 1 \end{bmatrix}$
- check: $LU = \begin{bmatrix} 1 & 0 & 0 \\\\ 3 & 1 & 0 \\\\ 0 & 2 & 1 \end{bmatrix} \begin{bmatrix} 1 & 2 & 1 \\\\ 0 & 2 & -2 \\\\ 0 & 0 & 5 \end{bmatrix} = \begin{bmatrix} 1 & 2 & 1 \\\\ 3 & 8 & 1 \\\\ 0 & 4 & 1 \end{bmatrix} = A$



{% include linear-algebra-explorer.html title="LU Multiplier Explorer" example="the worked matrix with elimination multipliers 3 and 2" %}

## See Also
- [Gaussian Elimination](Gaussian_Elimination)
- [Permutation Matrices](Permutation_Matrices)
- [System of Linear Equations](System_of_Linear_Equations)
- [Determinants](Determinants)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
