---
layout: default
permalink: /Schur_Decomposition
tags:
- linear-algebra
- matrix-decomposition
title: Schur Decomposition
---

## Schur Decomposition
Schur Decomposition (or "Schur Triangulation") is a matrix decomposition technique:
- it decomposes a matrix $A = QTQ^T$ where
- $Q$ is orthogonal, i.e. $Q^T Q = I$ 
- $T$ is upper triangular
- $T$ is called the *Schur Form* of $A$: it is upper triangular and has eivenvalues on the main diagonal 
- $Q$'s columns contain the eigenvectors of $A$ 

Schur Form $T$
- we can write it down as $T = D + N$ where
- $D$ is diagonal with eigenvalues on the diagonal and 
- $N$ is strictuly upper triangular 

[Symmetric Matrices](Symmetric_Matrices)
- if $A$ is symmetric, then $T$ is zero and there's only the $D$ component
- then we have the [Eigendecomposition](Eigendecomposition)

Computing Schur Decomposition:
- [QR Algorithm](QR_Algorithm) is an iterative algorithm that does that

## Properties
- every square complex matrix has a Schur decomposition (for real matrices $T$ may need $2 \times 2$ blocks)
- eigenvalues of $A$ sit on the diagonal of $T$: tr$(A)$ and det$(A)$ are read off $T$
- $A$ and $T$ are similar: same eigenvalues, trace, determinant
- $A$ normal $\Rightarrow T$ diagonal: the decomposition is then an eigendecomposition

## Worked Example
$A = \begin{pmatrix} 2 & 1 \\\\ 1 & 2 \end{pmatrix}$.
- $A (1, 1)^T = (3, 3)^T = 3 \cdot (1, 1)^T$: eigenvalue 3
- $A (1, -1)^T = (1, -1)^T$: eigenvalue 1
- $Q$ from $(1, 1)/\sqrt 2$ and $(1, -1)/\sqrt 2$, $D = $ diag$(3, 1)$: $A = Q D Q^T$
- $T = D$ here: symmetric $A$ has a diagonal Schur form


{% include linear-algebra-explorer.html title="Schur Form Explorer" example="the symmetric example A = [2,1; 1,2]" %}

## Applications
- [QR Algorithm](QR_Algorithm) computes the Schur form: this is the standard way to get eigenvalues numerically
- matrix functions, e.g. $e^A$: compute the function of $T$, then transform back
- stability: discrete time system is stable iff all diagonal entries of $T$ are inside the unit circle

## See Also
- [Eigendecomposition](Eigendecomposition)
- [QR Algorithm](QR_Algorithm)
- [Similar Matrices](Similar_Matrices)
- [Symmetric Matrices](Symmetric_Matrices)
