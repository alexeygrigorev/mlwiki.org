---
layout: default
permalink: /Stochastic_Matrices
tags:
- linear-algebra
- probability
title: Stochastic Matrices
description: "A stochastic matrix (Markov matrix) is a square matrix of transition probabilities for a Markov chain. Rows sum to 1, and powers of the matrix give multi-step transition probabilities."
last_updated: 2026-12-25
---
## Stochastic Matrices
A stochastic matrix (or Markov matrix) is a square [matrix](Matrix) of transition probabilities for a Markov chain: the entry $a_{ij}$ is the probability of moving from state $j$ to state $i$ in one step. It is a matrix $A$ which
- is square $n \times n$
- for all entries $0 \leqslant a_{ij} \leqslant 1$
- sum over each column is 1

If $\mathbf u_0$ is the distribution of the system over the states at step 0, then after one step the distribution is $\mathbf u_1 = A \mathbf u_0$, and after $k$ steps $\mathbf u_k = A^k \mathbf u_0$.

Example: take $A = \begin{bmatrix} 0.8 & 0.3 \\\\ 0.2 & 0.7 \end{bmatrix}$ and start in state 1 for sure, $\mathbf u_0 = (1, 0)$. Then $\mathbf u_1 = A \mathbf u_0 = (0.8, 0.2)$: after one step the system is in state 1 with probability 0.8 and in state 2 with probability 0.2. As $k$ grows, $\mathbf u_k$ approaches the steady state $(0.6, 0.4)$ (worked out in Example 1 below).


## Properties
- for any $k$, $A^k$ is also stochastic 
- its largest [eigenvalue](Eigenvalues_and_Eigenvectors) is $\lambda_1 = 1$
- all other eigenvalues are $\vert  \lambda_i \vert \leqslant 1$, and usually it's strictly less
### $\lambda_1 = 1$
Let take any stochastic $A$ 
- suppose $\lambda = 1$ is an eigenvalue
- then $A - \lambda I = A - I$ must be singular
- sum of columns of $A$ is 1. But when we subtract $1$ from diagonal, the sum is 0 for all columns
- so columns are now linearly dependent, and it means that rows are also linearly dependent
- then $(1,1,1) \in N(A^T)$ (left [Nullspace](Nullspace) of $A$)
- and the Nullspace $N(A)$ also contains something: it contains the eigenvector $\mathbf v_1$ that corresponds to $\lambda_1 = 0$

If $\lambda_1 < 0$, then $A^k$ for large $k$ will converge to $\mathbf O$ - a matrix with all zeros.

 

### Eigenvalues
- for stochastic matrices, eigenvalues of $A$ are the same as eigenvalues of $A^T$
- $\text{det } (A - \lambda I) = 0$
- $\text{det } (A - \lambda I)^T = \text{det } (A^T - \lambda I) = 0$


### [Recurrent Equation](Recurrence_Equation)
- $\mathbf u_k = A^k \mathbf u_0$
- Let's use the eigenvectors $\mathbf v_1 , \ ... \ , \mathbf v_n$ of $A$ as basis 
- then $\mathbf u_k = A^k \mathbf u_0 = c_1 \lambda_1^k \mathbf v_1 + c_2 \lambda_2^k \mathbf v_2 + \ ... \ c_n \lambda_n^k \mathbf v_n$
- $\lambda_1 = 1$ and the rest are less than 1, so for large $k$ we have 
- $\mathbf u_k \approx c_1 \mathbf v_1$
- $c_1 \mathbf v_1$ is the *steady state*
- This an application of the [Power Iteration](Power_Iteration) method



## Example
### Example 1
- $A = \begin{bmatrix} 0.8 & 0.3 \\\\ 0.2 & 0.7 \end{bmatrix}$
- $\lambda_1 = 1, \lambda_2 = 0.5$
- eigenvectors $\mathbf v_1 = (0.6, 0.4)$ and $(1, -1)$
- let's apply [Eigendecomposition](Eigendecomposition) of $A$:
- $A = S \Lambda S^{-1}$: $\begin{bmatrix} 0.8 & 0.3 \\\\ 0.2 & 0.7 \end{bmatrix} = \begin{bmatrix} 0.6 & 1 \\\\ 0.4 & -1 \end{bmatrix} \, \begin{bmatrix} 1 & 0 \\\\ 0 & 0.5 \end{bmatrix} \, \begin{bmatrix} 1 & 1 \\\\ 0.4 & -0.6 \end{bmatrix}$

Steady state:
- $A^2$ has the same $S$: $A^2 = S \Lambda S^{-1} \, S \Lambda S^{-1} = S \Lambda^2 S^{-1}$
- $A^k = S \Lambda^k S^{-1}$
- Thus, $A^k = \begin{bmatrix} 0.6 & 1 \\\\ 0.4 & -1 \end{bmatrix} \, \begin{bmatrix} 1^k & 0 \\\\ 0 & (0.5)^k \end{bmatrix} \, \begin{bmatrix} 1 & 1 \\\\ 0.4 & -0.6 \end{bmatrix}$
- as $k$ increases, $0.5^k$ becomes very small, so
- as $k \to \infty$, $A^k \to \begin{bmatrix} 0.6 & 1 \\\\ 0.4 & -1 \end{bmatrix} \, \begin{bmatrix} 1 & 0 \\\\ 0 & 0 \end{bmatrix} \, \begin{bmatrix} 1 & 1 \\\\ 0.4 & -0.6 \end{bmatrix} = \begin{bmatrix} 0.6 & 0.6 \\\\ 0.4 & 0.4 \end{bmatrix}$




{% include matrix-calculator.html mode="markov" title="Markov Chain Calculator" intro="Put in a transition matrix P and a starting state. You get the state after n steps, the matrix power P^n, and the stationary distribution back." defaults='{"P":[[0.8,0.3],[0.2,0.7]],"u0":[1,0],"n":10}' fallback="Worked example: P = [0.8, 0.3; 0.2, 0.7] and u0 = (1, 0) give u1 = (0.8, 0.2), and the stationary distribution is (0.6, 0.4)." %}

## See Also

- [Power Iteration](Power_Iteration)
- [Eigenvalues and Eigenvectors](Eigenvalues_and_Eigenvectors)
- [Recurrence Equations](Recurrence_Equations)
- [Eigendecomposition](Eigendecomposition)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
- Strang, G. Introduction to linear algebra.
- http://en.wikipedia.org/wiki/Stochastic_matrix
<div class="mlwiki-newsletter">
  <h2>DataTalks.Club Weekly</h2>
  <p>This page covers one concept. Our courses and events go deeper into it. Every Monday we send the week's free ML and AI courses, live workshops, new articles and podcast episodes to 155,000+ subscribers. Subscribe here, unsubscribe at any time.</p>
  <form class="mlwiki-newsletter-form" data-mlwiki-newsletter-form method="post" action="https://relay.datatalks.club/api/public/lists/dtc-newsletter/subscribe">
    <input type="email" name="email" required placeholder="you@example.com" autocomplete="email" aria-label="Email">
    <input type="text" name="company" tabindex="-1" autocomplete="off" class="mlwiki-newsletter-hp" aria-hidden="true">
    <button type="submit">Subscribe</button>
  </form>
  <p class="mlwiki-newsletter-status" data-mlwiki-newsletter-status role="status" hidden></p>
</div>
<script src="{{ '/assets/js/newsletter-signup.js' | relative_url }}" defer></script>
