---
layout: default
permalink: /Inverse_Iteration
tags:
- linear-algebra
title: Inverse Iteration
---
## Inverse Iteration

Inverse Iteration is a method for finding an eigenvector of a matrix $A$ for a known approximate eigenvalue $m$ :

- it's [Power Iteration](Power_Iteration) applied to $(A - m I)^{-1}$
- at each step the system $(A - m I) \, \mathbf x_{k+1} = \mathbf x_k$ is solved, e.g. with [LU Decomposition](LU_Decomposition), which can be computed once and then reused
- the eigenvalue of $(A - m I)^{-1}$ that has the largest magnitude is $1 / (\lambda - m)$, so the method converges to the eigenvector of the eigenvalue $\lambda$ closest to $m$

It's used in the [QR Algorithm](QR_Algorithm) for computing the eigenvectors once the eigenvalues are approximated.

## Worked Example
$A = $ diag$(2, 3)$, $m = 2.9$, $\mathbf x_0 = (1, 1)$.
- $(A - mI) = $ diag$(-0.9, 0.1)$
- solve diag$(-0.9, 0.1) \, \mathbf x_1 = (1, 1)$: $\mathbf x_1 = (-1.11, \ 10)$
- direction of $\mathbf x_1$: almost $(0, 1)$, the eigenvector for $\lambda = 3$


{% include linear-algebra-explorer.html title="Shifted Inverse Iteration Explorer" example="A = diag(2,3), shift 2.9 and x₀ = (1,1)" %}

## See Also
- [Power Iteration](Power_Iteration)
- [QR Algorithm](QR_Algorithm)
- [Eigenvalues and Eigenvectors](Eigenvalues_and_Eigenvectors)

## Sources
- [Numerical Recipes, ch. 11](http://www.aip.de/groups/soe/local/numres/bookcpdf/c11-3.pdf)
