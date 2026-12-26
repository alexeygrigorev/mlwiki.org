---
layout: default
permalink: /Matrix
tags:
- linear-algebra
title: Matrix
---

## Matrix
In [Linear Algebra](Linear_Algebra) a $m \times n$ matrix $A$ is a rectangular array with $m$ rows and $n$ columns:

$$A = \begin{bmatrix}
a_{11} & a_{12} & ... & a_{1n}\\ 
a_{21} & a_{22} & ... & a_{2n}\\ 
... & ... &  ... & ... \\ 
a_{m1} & a_{m2} & ... & a_{mn}
\end{bmatrix}$$

$\{a_{ij}\}$ (or $(A)_{ij}$) are components of the matrix $A$

if $m = n$, then $A$ is called *rectangular*

$(a_{11}, a_{22}, ..., a_{nn})$ are diagonal elements


## Operations
- [Matrix Multiplication](Matrix_Multiplication): Can multiply a matrix by a scalar, by a vector or by another matrix
- Matrix Transposition
- [Inversion](Inverse_Matrices) 
- ...


## Types
Matrices can be:
- square $n \times n$ and rectangular $m \times n$ 
- [Rank-1 Matrices](Outer_Product)
- Identity matrices 
- [Symmetric Matrices](Symmetric_Matrices)
- [Orthogonal Matrices](Orthogonal_Matrices)
- Rotation Matrices
- [Similar Matrices](Similar_Matrices)
- [Positive-Definite Matrices](Positive-Definite_Matrices)


## Decompositions
- [LU Decomposition](LU_Decomposition): $A = LU$ where $L$ is lower triangular and $U$ is upper triangular
- [QR Decomposition](QR_Decomposition): $A = QR$ where $Q$ 
- [Eigendecomposition](Eigendecomposition): $A = S \Lambda S^{-1}$ with diagonal $\Lambda$ 
- special case of EVD: [Spectral Theorem](Spectral_Theorem): $A = Q \Lambda Q^T$ with diagonal $\Lambda$ and Orthogonal $Q$
- [Singular Value Decomposition](Singular_Value_Decomposition): $A = U \Sigma V^T$ with diagonal $\Sigma$ and orthogonal $U$ and $V$ 


## Matrices as Vectors
We can see matrices as vectors, and they also can form [Vector Spaces](Vector_Spaces)
- see [Matrix Vector Spaces](Matrix_Vector_Spaces)
- they have [inner product](Dot_Product) (element-wise) and norm ([Frobenius Norm](Frobenius_Norm))


## Worked Example
$$\begin{bmatrix}
2 & 5\\
1 & 3
\end{bmatrix} \cdot \begin{bmatrix}
1 \\
2
\end{bmatrix} $$


Row at a time:
- $[2 \ 5] \begin{bmatrix} 1 \\\\ 2 \end{bmatrix} = 2 \cdot 1 + 5 \cdot 2 = 12$
- $[1 \ 3] \begin{bmatrix} 1 \\\\ 2 \end{bmatrix} = 1 \cdot 1 + 3 \cdot 2 = 7$
- so $\begin{bmatrix} 2 & 5\\\\ 1 & 3 \end{bmatrix} \cdot \begin{bmatrix} 1 \\\\ 2 \end{bmatrix} = \begin{bmatrix} 12 \\\\ 7 \end{bmatrix}$


Column at a time
- $1 \begin{bmatrix} 2 \\\\ 1 \end{bmatrix} + 2 \begin{bmatrix} 5 \\\\ 3 \end{bmatrix} = \begin{bmatrix} 12 \\\\ 7 \end{bmatrix}$



{% include linear-algebra-explorer.html title="Matrix–Vector Product Explorer" example="A = [2,5; 1,3] multiplying (1,2)" %}

## Applications
- A system of linear equations is written as one matrix equation $A \mathbf x = \mathbf b$: see [System of Linear Equations](System_of_Linear_Equations)
- A matrix is a linear transformation: $A \mathbf x$ maps a vector from $\mathbb R^n$ to a vector in $\mathbb R^m$
- In [Multivariate Linear Regression](Multivariate_Linear_Regression), the training examples are rows of a design matrix $X$ and the model is $X \mathbf w = \mathbf y$

## See Also
- [Linear Algebra](Linear_Algebra)
- [Matrix Multiplication](Matrix_Multiplication)
- [LU Decomposition](LU_Decomposition)
- [Singular Value Decomposition](Singular_Value_Decomposition)
- [Vector Spaces](Vector_Spaces)


## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
- Kurosh A.G., A Course in Higher Algebra (in Russian)
