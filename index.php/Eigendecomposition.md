---
layout: default
permalink: /Eigendecomposition
tags:
- linear-algebra
- matrix-decomposition
title: Eigendecomposition
---
## Eigen Decomposition
Eigen Decomposition or, sometimes, Eigenvalue Decomposition (shortcut EVD)
- is a way of diagonalizing a square $n \times n$ [matrix](Matrix) $A$ 


We can turn a matrix into a diagonal one by using [eigenvectors](Eigenvalues_and_Eigenvectors)
- $A$ is square 


Eigenvalue decomposition is a decomposition of a matrix into a "canonical form"
- we want to constrict a diagonal matrix from a given one
- a matrix $A$ is *diagonalizable* if it's [similar](Similar_Matrices) to a diagonal matrix
  - (a matrix $A$ is similar to $B$ if there exists an invertible $M$ s.t. $B = M^{-1} A \, M$)
- $A$ is diagonalizable if there exists [invertible matrix](Inverse_Matrices) $P$ s.t.  $P^{-1} A \, P$ is diagonal



Why can we do it?
- if all eigenvalues $\lambda_1, \ ... \ , \lambda_n$ are different 
- then all eigenvalues $\mathbf x_1, \ ... \ , \mathbf x_n$ are linearly independent
- so any matrix with distinct eigenvalues can be decomposed by eigenvalue decomposition
- see proof in Eigenvalues and Eigenvectors


Diagonalization:
- $S^{-1} A S = \Lambda$
- $\text{diag } \Lambda = (\lambda_1, \ ... \ , \lambda_n)$


Eigenvalue Decomposition:
- if $A$ is symmetric, then there exists $S$ and $\Lambda$ s.t.
- $A = S \Lambda S^T$
- because for symmetric $A$ the eigenvectors in $S$ are orthonormal, so $S$ is [Orthogonal](Orthogonal_Matrices)



### Intuition
Suppose we have $n$ linearly independent eigenvectors $\mathbf x_i$ of $A$
- let's put them in columns of a matrix $S$ - eigenvector matrix 
- $S = \begin{bmatrix} \vert  & & \vert \\\\ \vert\mathbf x_1 & ... & \mathbf x_n \\\\ \vert  & & \vert \\\\ \vert\end{bmatrix}$


Now what if we multiply $AS$? 
- since all these $\mathbf x_i$ are eigenvectors, $A \mathbf x_i = \lambda_i \mathbf x_i$ 
- thus, $AS = A \begin{bmatrix} \vert  & \vert & & \vert \\\\ \vert\mathbf x_1 & \mathbf x_2 & ... & \mathbf x_n \\\\ \vert  & \vert & & \vert \\\\ \vert\end{bmatrix} = \begin{bmatrix} \vert  & \vert & & \vert \\\\ \vert\lambda_1 \, \mathbf x_1 & \lambda_2 \, \mathbf x_2 & ... & \lambda_m \, \mathbf x_n \\\\ \vert  & \vert & & \vert \\\\ \vert\end{bmatrix}$ 
- ok, now let's take the $\lambda_i$'s out: $\begin{bmatrix} \vert  & & \vert \\\\ \vert\lambda_1 \, \mathbf x_1 &  \lambda_2 \, \mathbf x_2 & ... & \lambda_m \, \mathbf x_n \\\\ \vert  & & \vert \\\\ \vert\end{bmatrix} = \begin{bmatrix} \vert  & \vert & & \vert \\\\ \vert\mathbf x_1 & \mathbf x_2 & ... & \mathbf x_n \\\\ \vert  & \vert &  & \vert \\\\ \vert\end{bmatrix} \begin{bmatrix} \lambda_1 & 0 & \cdots & 0 \\\\ 0 & \lambda_2 & \cdots & 0 \\\\ \vdots & \vdots & \ddots & \vdots \\\\ 0 & 0 & \cdots & \lambda_n \\\\ \end{bmatrix}$
- let's call this diagonal matrix $\Lambda = \begin{bmatrix} \lambda_1 & 0 & \cdots & 0 \\\\ 0 & \lambda_2 & \cdots & 0 \\\\ \vdots & \vdots & \ddots & \vdots \\\\ 0 & 0 & \cdots & \lambda_n \\\\ \end{bmatrix}$
- so $AS = S \Lambda$


### Decomposition
- if $S$ is invertible (or all $\mathbf x_i$ are independent), then
- $\Lambda = S^{-1} A \, S$ - this is called *diagonalization* of $A$ 
- and $A = S \Lambda S^{-1}$ - another factorization of $A$ 
- if $A$ is diagonal, then $\Lambda = A$, but if it's triangular, we still need to calculate $\Lambda$


### [Symmetric Matrices](Symmetric_Matrices)
For symmetric $A$
- its eigenvalues are orthonormal,
- so the matrix $S$ is orthogonal
- thus, $A = S \Lambda S^{-1} = S \Lambda S^T$
- So we write $A = Q \Lambda Q^T$, where $Q$ is orthogonal



## Worked Example
Let $A = \begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\\\ \end{bmatrix}$
- $\text{det}(A - \lambda I) = \begin{bmatrix} 3 - \lambda & 1 \\\\ 1 & 3- \lambda \\\\ \end{bmatrix} = (3 - \lambda)^2 - 1 = 0$
- or $(3 - \lambda)^2 = 1$
- $3 - \lambda = \pm 1$
- $\lambda_1 = 4, \lambda_2 = 2$

Now can find eigenvectors
- $(A - \lambda_1 I) \mathbf x_1 = (A - 4 I) \mathbf x_1 = 0$, so $x_1 = \begin{bmatrix} 1 \\\\ 1 \end{bmatrix} \in N(A - 4 I)$
- $(A - \lambda_2 I) \mathbf x_2 = (A - 2 I) \mathbf x_2 = 0$, so $x_2 = \begin{bmatrix} -1 \\\\ 1 \end{bmatrix} \in N(A - 2 I)$

- $S = \begin{bmatrix} 1 & -1 \\\\ 1 & 1 \end{bmatrix}$ (eigenvectors as columns), $\Lambda = \begin{bmatrix} 4 & 0 \\\\ 0 & 2 \end{bmatrix}$
- $S^{-1} = \cfrac{1}{2} \begin{bmatrix} 1 & 1 \\\\ -1 & 1 \end{bmatrix}$
- $S \Lambda S^{-1} = \begin{bmatrix} 4 & -2 \\\\ 4 & 2 \end{bmatrix} \cdot \cfrac{1}{2} \begin{bmatrix} 1 & 1 \\\\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 3 & 1 \\\\ 1 & 3 \end{bmatrix} = A$


## Use Cases
### Calculating Powers: $A^k$
- if $A \mathbf x = \lambda \mathbf x$ then 
- $A^2 \mathbf x = \lambda A \mathbf x = \lambda^2 \mathbf x$
- so $\lambda$s are squared when $A$ is squared 

same for diagonalizable matrices:
- $A^2 = A A = (S \Lambda S^{-1}) (S \Lambda S^{-1}) = S \Lambda^2 S^{-1}$
- and $A^k = S \Lambda^k S^{-1}$
- so this factorization is better for powers than [LU Factorization](LU_Factorization)

This is useful for calculating the steady state probabilities of Markov Chains - by calculating the powers of [Stochastic Matrices](Stochastic_Matrices) - matrix representation of a Markov Chain


### [Recurrence Equation](Recurrence_Equation)
Suppose you are given a vector $\mathbf u_0$ and a recurrent formula $\mathbf u_{k+1} = A \mathbf u_{k}$
- how would you find $\mathbf u_{100}$?
- can repeat it 100 times 
- or, note that $\mathbf u_{100} = A \mathbf u_{99} = A^2 \mathbf u_{98} = \ ... \ =  A^{100} \mathbf u_{0}$

- Suppose $A$ is invertible. 
- Then one possible basis for $A$ is its eigenvectors $\mathbf v_i$
- let's express $\mathbf u_0$ in this basis: $\mathbf u_0 = c_1 \mathbf v_1 + \ ... \ + c_n \mathbf v_n = S \mathbf c$
- now let's multiply both parts by $A$:  
  - $A \mathbf u_0 = A c_1 \mathbf v_1 + \ ... \ + A c_n \mathbf v_n = A S \mathbf c$
  - $A \mathbf u_0 = c_1 \lambda_1 \mathbf v_1 + \ ... \ + c_n \lambda_n \mathbf v_n = \Lambda S \mathbf c$
- then $\mathbf u_{100} = c_1 \lambda_1^{100} \mathbf v_1 + \ ... \ + c_n \lambda_n^{100} \mathbf v_n = \Lambda^{100} S \mathbf c$


### Fibonacci Numbers
- Fibonacci numbers is a sequence 0, 1, 1, 2, 3, 5, 8, 13... 
- $F_{k + 2} = F_{k+ 1} + F_{k}$
- it's a second order [Recurrence Equation](Recurrence_Equation)
- Let's build a system: $\begin{cases} F_{k+2} = F_{k+1} + F_{k} \\\\ F_{k+1} = F_{k+1} \\\\ \end{cases}$
- so let $\mathbf u_k = \begin{bmatrix} F_{k+1} \\\\ F_{k} \end{bmatrix}$, 
- then $\mathbf u_{k + 1} = \begin{bmatrix} 1 & 1 \\\\ 1 & 0 \end{bmatrix} \begin{bmatrix} F_{k+1} \\\\ F_{k} \end{bmatrix} = A \, \mathbf u_k$
- so we have the recurrence equation $\mathbf u_{k+1} = A \mathbf u_k$
- note that $A$ is symmetric, so it's diagonalizable 
- let's find eigenvalues:
  - $\vert  A - \lambda I \vert = \begin{vmatrix} \vert1 - \lambda & 1 \\\\ 1  & -\lambda \end{vmatrix} = \lambda^2 - \lambda - 1 = 0$ 
  - or $\lambda_{1,2} = \cfrac{1 \pm \sqrt{1+4}}{2} = \cfrac{1 \pm \sqrt{5}}{2}$ 
  - $\lambda_1 = 0.5 (1 + \sqrt{5}) \approx  1.618$
  - $\lambda_1 = 0.5 (1 - \sqrt{5}) \approx -0.618$
- so, $\mathbf u_{100} = c_1 \lambda_1^{100} \mathbf v_1 + c_2 \lambda_2^{100} \mathbf v_2$
  - $\lambda_1 > 1$ so powers of it grow faster, and $\vert \lambda_2\vert < 1$, so its powers decay
- thus $\lambda_1$ controls everything
- and we can approximate $F_{100} \approx c_1 \lambda_1^{100}$


{% include matrix-calculator.html mode="eigen" title="Eigendecomposition Calculator" intro="Put in a 2 x 2 matrix. You get the characteristic polynomial, the eigenvalues and eigenvectors, and the check S L S^-1 = A back." defaults='{"A":[[3,1],[1,3]]}' fallback="Worked example: A = [3, 1; 1, 3] has eigenvalue 4 with eigenvector (1, 1) and eigenvalue 2 with eigenvector (-1, 1), and S L S^-1 = A." %}

## See Also
- [Eigenvalues and Eigenvectors](Eigenvalues_and_Eigenvectors)
- [Schur Decomposition](Schur_Decomposition)
- [Spectral Theorem](Spectral_Theorem)
- [Similar Matrices](Similar_Matrices)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
- http://en.wikipedia.org/wiki/Diagonalizable_matrix
- Strang, G. Introduction to linear algebra.
