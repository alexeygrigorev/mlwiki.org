---
layout: default
permalink: /Givens_Transformation
tags:
- linear-algebra
- matrix-decomposition
title: Givens Transformation
---

## Givens Transformation
Givens Transformation or Givens Rotation is an Orthogonal transformation 

Givens Rotation

Parallelizing

http://www.cse.buffalo.edu/faculty/miller/Courses/CSE633/Eric-Mikida-Fall-2011.pdf

## Form
In the plane of two coordinates, a Givens rotation is
- $G = \begin{pmatrix} c & s \\\\ -s & c \end{pmatrix}$ with $c = \cos \theta$, $s = \sin \theta$
- $G^T G = I$, det $G = 1$: $G$ is orthogonal
- in $n$ dimensions $G$ is the identity outside the two chosen coordinates

### Example
$c = 3/5$, $s = 4/5$, vector $(3, 4)$:
- $3 \cdot \frac{3}{5} + 4 \cdot \frac{4}{5} = \frac{9 + 16}{5} = 5$
- $-3 \cdot \frac{4}{5} + 4 \cdot \frac{3}{5} = \frac{-12 + 12}{5} = 0$
- result $(5, 0)$


{% include linear-algebra-explorer.html title="Givens Rotation Explorer" example="the vector (3,4) and the rotation with c = 3/5 and s = 4/5" %}

## Applications
- QR decomposition: zero out entries below the diagonal one at a time
- [QR Algorithm](QR_Algorithm): reduction to Hessenberg / tridiagonal form
- least squares: apply rotations to the augmented matrix, no normal equations needed

## See Also
- [Householder Transformation](Householder_Transformation)
- [Orthogonal Matrices](Orthogonal_Matrices)
- [QR Algorithm](QR_Algorithm)
- [Matrix Multiplication](Matrix_Multiplication)
