---
layout: default
permalink: /Four_Fundamental_Subspaces
tags:
- linear-algebra
title: Four Fundamental Subspaces
---
## Four Fundamental Subspaces
A [matrix](Matrix) $A$ has four subspaces: 
- [Column Space](Column_Space) $C(A)$
- [Nullspace](Nullspace) $N(A)$
- [Row Space](Row_Space) $C(A^T)$ of $A$ is the same as Column Space of $A^T$
- Nullspace of $A^T$ (also called "Left Nullspace")


<img width="40%" src="/assets/images/alexeygrigorev.com/diagram0.svg" alt="Image" />


## Some Properties
Suppose we have an $m \times n$ matrix of rank $r$ 

### [Orthogonality](Orthogonality)
- Nullspace of $A$ is orthogonal to the row space: $N(A) \; \bot \; C(A^T)$
- Left nullspace of $A$ is orthogonal to the column space:  $N(A^T) \; \bot \; C(A)$
- see the proof in [Space Orthogonality#Row space and Nullspace](Space_Orthogonality#row-space-and-nullspace)


### [Column Space](Column_Space)
- $\text{dim } C(A) = r$, there are $r$ pivot columns
- basis: columns of $A$ 


### [Row Space](Row_Space)
- $\text{dim } C(A^T) = r = \text{dim } C(A)$, there are $r$ pivot rows - the same dim as for Column Space
- Let $R$ be Row Reduced Echelon Form of $A$, then $C(A^T) = C(R^T)$
- basis: first $r$ rows of $R$


### [Nullspace](Nullspace)
- $\text{dim } N(A) = n - r$ - the number of free variables
- basis: special solutions for [$A\mathbf x = \mathbf 0$](Homogeneous_Systems_of_Linear_Equations)


### [Left Nullspace](Nullspace#left-nullspace)
- This is the nullspace of $A^T$ ($A^T$ is $n \times m$ matrix of rank $r$)
- $\text{dim } N(A^T) = m - r$ - there are $m$ columns, $m$ variables, and $m - r$ free variables


## [Singular Value Decomposition](Singular_Value_Decomposition)
We know how to find the basis for all the subspaces
- e.g. from using [Gaussian Elimination](Gaussian_Elimination) transform the matrix to the echelon form and find them
- but these bases are not "perfect". We want to use Orthogonal Vectors instead


SVD finds these bases:
- if $A V = U \Sigma$ then
- $\mathbf v_1, \ ... \ , \mathbf v_r$ is the basis for the row space $C(A^T)$
- $\mathbf v_{r+1}, \ ... \ , \mathbf v_{n}$ is the basis for the nullspace $N(A)$
- $\mathbf u_1, \ ... \ , \mathbf u_r$ is the basis for the column space $C(A)$
- $\mathbf u_{r+1}, \ ... \ , \mathbf u_{m}$ is the basis for the left nullspace $N(A^T)$


<img width="50%" src="/assets/images/alexeygrigorev.com/diagram3-svd.svg" alt="Image" />

## Worked Example
**Example**. Consider a system with $A = \begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 2 & 3 & 4 \end{bmatrix}$ and $\mathbf b = \begin{bmatrix} 0 \\\\ 1 \\\\ 1 \end{bmatrix}$.

The column space $C(A)$ is formed by all linear combinations of columns of $A$: i.e. it is $\alpha_1 \begin{bmatrix} 1 \\\\ 1 \\\\ 2 \end{bmatrix} + \alpha_2 \begin{bmatrix} 1 \\\\ 2 \\\\ 3 \end{bmatrix} + \alpha_3 \begin{bmatrix} 1 \\\\ 3 \\\\ 4 \end{bmatrix}$ with all possible choices of $(\alpha_1, \alpha_2, \alpha_3)$.

The row space $C(A^T)$ is formed by linear combinations of rows of $A$: $\beta_1 \begin{bmatrix} 1 \\\\ 1 \\\\ 1 \end{bmatrix} + \beta_2 \begin{bmatrix} 1 \\\\ 2 \\\\ 3 \end{bmatrix} + \beta_3 \begin{bmatrix} 2 \\\\ 3 \\\\ 4 \end{bmatrix}$ for all possible choices of $(\beta_1, \beta_2, \beta_3)$.

First, we notice that the third row of $A$ is a sum of the first one and the second one. Thus, the dimensionality of the row space $C(A^T)$ is 2, and it means that the dimensionality of the nullpace $N(A)$ must be $m - r = 3-2=1$.

Let's get back to our matrix $A = \begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 2 & 3 & 4 \end{bmatrix}$ and its RREF is $R = \begin{bmatrix} 1 & 0 & -1 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & 0 \end{bmatrix}$

The free variable can take any value, for example, we can assign $x_3 = 1$, so the solution to $A \mathbf x = \mathbf 0$ is $x_n = \begin{bmatrix} x_1 \\\\ x_2 \\\\ 1 \end{bmatrix}$. Now we solve  the system and obtain $x_1 = 1, x_2 = -2$, so the solution is $x_n = \begin{bmatrix} 1 \\\\ -2 \\\\ 1 \end{bmatrix}$.

So the nullspace of $A$ is a line.


{% include linear-algebra-explorer.html title="Four Subspaces Explorer" example="the worked system with rows (1,1,1), (1,2,3), (2,3,4)" %}

## Applications
The *general* solution to the system is $\mathbf x = \mathbf x_p + \mathbf x_n$, where $\mathbf x_p$ is some solution to the system, and $\mathbf x_n$ is the *homogenous* (nullspace) solution to $A \mathbf x = \mathbf 0$. It works because $A \mathbf x = A (\mathbf x_p + \mathbf x_n) = A \mathbf x_p + A \mathbf x_n = \mathbf b + \mathbf 0 = \mathbf b$.

A solution exists only if the right-side $\mathbf b$ belongs to the column space $C(A)$, i.e. when $\mathbf b$ is a linear combination of columns of $A$.


## See Also
- [Column Space](Column_Space)
- [Nullspace](Nullspace)
- [Row Space](Row_Space)
- [Fundamental Theorem of Linear Algebra](Fundamental_Theorem_of_Linear_Algebra)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
- The fundamental theorem of linear algebra, G. Strang [link](http://www.engineering.iastate.edu/~julied/classes/CE570/Notes/strangpaper.pdf)
- The Four Fundamental Subspaces: 4 Lines, G. Strang, [link](http://web.mit.edu/18.06/www/Essays/newpaper_ver3.pdf)
- Seminar Hot Topics in Information Management IMSEM (TUB)
