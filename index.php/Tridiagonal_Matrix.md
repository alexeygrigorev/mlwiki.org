---
layout: default
permalink: /Tridiagonal_Matrix
tags:
- linear-algebra
title: Tridiagonal Matrix
---

## Tridiagonal Matrix
A tridiagonal matrix is a matrix that has non-zero elements only on the main diagonal and on the two diagonals adjacent to it - the subdiagonal (below) and the superdiagonal (above). All other elements are zero:

$$A =
\begin{bmatrix}
b_1 & c_1 &        &        &   \\
a_2 & b_2 & c_2    &        &   \\
    & a_3 & b_3    & \ddots &   \\
    &     & \ddots & \ddots & c_{n-1} \\
    &     &        & a_n    & b_n
\end{bmatrix}$$

where
- $b_1, ..., b_n$ are the elements of the main diagonal
- $a_2, ..., a_n$ are the elements of the subdiagonal
- $c_1, ..., c_{n-1}$ are the elements of the superdiagonal

A tridiagonal matrix is a special case of a band matrix (bandwidth 1). If in addition $a_i = c_{i-1}$ for all $i$, the matrix is symmetric tridiagonal.

Properties:
- an $n \times n$ tridiagonal matrix has only $3n - 2$ non-zero elements, so it can be stored in $O(n)$ space - just the three diagonals
- the determinant can be computed with a [Recurrence Equation](Recurrence_Equations): if $f_k$ is the determinant of the leading $k \times k$ submatrix, then $f_0 = 1$, $f_1 = b_1$ and $f_k = b_k f_{k-1} - a_k c_{k-1} f_{k-2}$

## Where Tridiagonal Matrices Arise
- Discretization of differential equations: approximating the second derivative on a grid with the finite difference $(u_{i-1} - 2u_i + u_{i+1}) / h^2$ couples each point only to its two neighbours, so e.g. the Poisson equation becomes a tridiagonal system with $2$ on the main diagonal and $-1$ on both side diagonals
- Cubic spline interpolation: the system for the second derivatives of the spline at the knots is tridiagonal
- [Eigenvalues and Eigenvectors](Eigenvalues_and_Eigenvectors): a symmetric matrix can be reduced to symmetric tridiagonal form with orthogonal transformations (see [Hessenberg Decomposition](Hessenberg_Decomposition)), and eigenvalue algorithms such as the [QR Algorithm](QR_Algorithm) then work with the tridiagonal form

## Solving Tridiagonal Systems
A system $A \mathbf{x} = \mathbf{d}$ with a tridiagonal $A$ can be solved in $O(n)$ operations - instead of $O(n^3)$ for a general system - with the Thomas algorithm, a streamlined version of [Gaussian Elimination](Gaussian_Elimination) without pivoting.

Forward sweep - eliminate the subdiagonal:
- $c'_1 = c_1 / b_1$ and $d'_1 = d_1 / b_1$
- for $i = 2, ..., n$: $c'_i = c_i / (b_i - a_i c'_{i-1})$ and $d'_i = (d_i - a_i d'_{i-1}) / (b_i - a_i c'_{i-1})$

Back substitution:
- $x_n = d'_n$
- for $i = n-1, ..., 1$: $x_i = d'_i - c'_i x_{i+1}$

Note: the algorithm divides by $b_i - a_i c'_{i-1}$, so it is applied when these denominators are safely non-zero - in particular it works well for diagonally dominant matrices and for symmetric positive definite matrices. In the general case use [LU Decomposition](LU_Decomposition) with pivoting instead.

### Example
Solve
$$
\begin{bmatrix}
2 & 1 & 0 \\
1 & 2 & 1 \\
0 & 1 & 2
\end{bmatrix}
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} =
\begin{bmatrix} 4 \\ 8 \\ 8 \end{bmatrix}$$

Forward sweep:
- $c'_1 = 1/2$, $d'_1 = 4/2 = 2$
- $i = 2$: denominator $= 2 - 1 \cdot \frac{1}{2} = \frac{3}{2}$, so $c'_2 = \frac{2}{3}$ and $d'_2 = (8 - 1 \cdot 2) / \frac{3}{2} = 4$
- $i = 3$: $d'_3 = (8 - 1 \cdot 4) / (2 - 1 \cdot \frac{2}{3}) = 4 / \frac{4}{3} = 3$

Back substitution:
- $x_3 = 3$
- $x_2 = 4 - \frac{2}{3} \cdot 3 = 2$
- $x_1 = 2 - \frac{1}{2} \cdot 2 = 1$

So $\mathbf{x} = (1, 2, 3)$.


{% include linear-algebra-explorer.html title="Tridiagonal Solve Stepper" example="the 3 × 3 tridiagonal system with diagonal 2, adjacent entries 1 and b = (4,8,8)" %}

## Applications
- cubic spline coefficients: one tridiagonal system
- 1D heat / Poisson equations on a grid
- Lanczos / QR: big matrix first reduced to tridiagonal form

## See Also
- [Triangular Matrices](Triangular_Matrices) - non-zero elements on and on one side of the main diagonal only
- [Hessenberg Decomposition](Hessenberg_Decomposition) - reduction to almost-triangular form; for symmetric matrices the result is tridiagonal

## Sources
- [Matrix Computations (book)](Matrix_Computations_%28book%29)
