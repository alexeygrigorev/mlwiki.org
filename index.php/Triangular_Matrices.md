---
layout: default
permalink: /Triangular_Matrices
tags:
- linear-algebra
title: Triangular Matrices
---

## Triangular Matrices
A triangular matrix is a square [matrix](Matrix) whose entries on one side of the main diagonal are all zero:
- *upper triangular*: $a_{ij} = 0$ for $i > j$, e.g. $\begin{bmatrix} 1 & 2 & 3 \\ 0 & 4 & 5 \\ 0 & 0 & 6 \end{bmatrix}$
- *lower triangular*: $a_{ij} = 0$ for $i < j$, e.g. $\begin{bmatrix} 1 & 0 & 0 \\ 2 & 4 & 0 \\ 3 & 5 & 6 \end{bmatrix}$

The determinant of a triangular matrix is the product of its diagonal entries, $\det A = a_{11} a_{22} \cdots a_{nn}$, so it is invertible exactly when no diagonal entry is zero. A system $A \mathbf x = \mathbf b$ with triangular $A$ needs no elimination: it is solved by back substitution (upper triangular) or forward substitution (lower triangular).

Example: solve $\begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix} \mathbf x = \begin{bmatrix} 5 \\ 6 \end{bmatrix}$. The last row gives $3y = 6$, so $y = 2$; substituting back into the first row, $2x + 2 = 5$, so $x = 1.5$.

A [tridiagonal matrix](Tridiagonal_Matrix) is a special case: nonzero entries only on the main diagonal and the two diagonals next to it.

Unit-triangular matrices have ones on the diagonal

Properties 
- Inverse of upper (lower) is upper (lower)
- Product of two upper (lower) matrices is upper (lower)
- Inverse of unit upper (lower) is also unit upper (lower)
- Product of two unit upper (lower) matrices is also unit upper (lower)

## Sources
- [Matrix Computations (book)](Matrix_Computations_%28book%29)
