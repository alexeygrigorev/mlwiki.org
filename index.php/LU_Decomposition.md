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

## See Also
- [Gaussian Elimination](Gaussian_Elimination)
- [Permutation Matrices](Permutation_Matrices)
- [System of Linear Equations](System_of_Linear_Equations)
- [Determinants](Determinants)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
