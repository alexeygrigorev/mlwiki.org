---
layout: default
permalink: /Row_Space
tags:
- linear-algebra
title: Row Space
---
## Row Space
This is one of the [Four Fundamental Subspaces](Four_Fundamental_Subspaces)

A *Row Space* $C(A^T)$ of a [matrix](Matrix) $A$ is all linear [combinations](Combinations) of rows of $A$, or all combinations of columns of $A^T$


Row Space
- $\text{dim } C(A^T) = r = \text{dim } C(A)$, there are $r$ pivot rows - the same dim as for [Column Space](Column_Space)
- basis: maximal system of linearly independent vectors from $A^T$ 
- when we get Row Reduced Echelon Form $R$ by applying [Gaussian Elimination](Gaussian_Elimination) to $A$, the column space changes, so $C(A) \ne C(R)$
- but because we did row operations the row space should remain the same: it changed only the column space
- so $C(A^T) = C(R^T)$
- alternatively, we can take first $r$ rows of $R$ for the basis 


Why the row space remains the same? 
- all the operations were performed on rows - and we  allowed to do only linear combinations 
- so each linear operation gives us rows from the same space 
- we may change the basis, but the space remains the same 
- and cleanest form of the row space is the rows from $R$ 


## Worked Example
$A = \begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 1 & 1 \end{bmatrix}$
- [Gaussian Elimination](Gaussian_Elimination) gives $R = \begin{bmatrix} 1 & 0 & -1 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & 0 \end{bmatrix}$ (Row Reduced Echelon Form)
- row operations do not change the row space: $C(A^T) = C(R^T)$
- basis: non-zero rows of $R$, i.e. $(1, 0, -1)$ and $(0, 1, 2)$
- dim $C(A^T) = 2 = $ rank of $A$


{% include linear-algebra-explorer.html title="Row Space Explorer" example="the matrix with rows (1,2,3), (2,4,6), (1,1,1)" %}

## Applications
- Row space and [Nullspace](Nullspace) are orthogonal complements in $\mathbb R^n$ (see [Space Orthogonality](Space_Orthogonality)): $\mathbf x \in C(A^T)$ iff $\mathbf x$ is orthogonal to all solutions of $A \mathbf x = \mathbf 0$
- The basis from $R$ gives the rank of $A$ and shows which variables are pivot variables in $A \mathbf x = \mathbf b$


## See Also
- Four Fundamental Subspaces


## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
