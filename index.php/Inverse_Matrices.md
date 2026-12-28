---
layout: default
permalink: /Inverse_Matrices
tags:
- linear-algebra
title: Inverse Matrices
last_updated: 2026-09-23
---
## Inverse Matrices
## Invertible Matrix
A square matrix $A$ is invertible if there exists $B$ s.t. $A \times B = B \times A = I_n$
- if $B$ exists, then it's denoted $A^{-1}$
- $A$ in such case is called *non-singular*
- otherwise (no $A^{-1}$ exists) $A$ is called *singular*
- test: Gauss-Jordan on $[A \; \vert \; I]$ - $A$ is invertible iff it reduces to $I$

A square $n \times n$ [matrix](Matrix) $A$ has inverse (or $A$ is *invertible*) if there exists $B$ s.t. $A \times B = B \times A = I_n$ 
- If $B$ exists, then it's denoted $A^{-1}$  
- $A$ in such case is called *non-singular*
- otherwise (no $A^{-1}$ exists) $A$ is called *singular*



There are two types of inverses:
- left and right
- $\underbrace{A \times A^{-1}}_\text{left} = I_n = \underbrace{A^{-1} \times A}_\text{right}$ 
- for square matrices left and right inverses are equal


## Finding the Inverse
### Gauss-Jordan Elimination
Suppose we have an equation $A \times A^{-1} = I$
- how can we solve it to find $A^{-1}$? Let's replace $A^{-1}$ by $X$ and solve $A \times X = I$
- $A \times X = \begin{bmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\\\ \end{bmatrix} \times \begin{bmatrix} x_{11} & x_{12} \\\\ x_{21} & x_{22} \\\\ \end{bmatrix} = \begin{bmatrix} 1 & 0 \\\\ 0 & 1 \end{bmatrix} = I$
- one idea: Solve $n$ different [systems of linear equations](System_of_Linear_Equations)
  - $\begin{bmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\\\ \end{bmatrix} \times \begin{bmatrix} x_{11} \\\\ x_{21} \\\\ \end{bmatrix} = \begin{bmatrix} 1 \\\\ 0 \end{bmatrix}$ and 
  - $\begin{bmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\\\ \end{bmatrix} \times \begin{bmatrix} x_{12} \\\\ x_{22} \\\\ \end{bmatrix} = \begin{bmatrix} 0 \\\\ 1 \end{bmatrix}$ 
  - i.e. for $i$th system, take $i$th column of $X$ ($\mathbf x_i$) and $i$th row of $I$ ($\mathbf  e_i$)
- we have a bunch of systems like $A \mathbf x_i = \mathbf e_i$ that we know how to solve
  - so we can use [Gaussian Elimination](Gaussian_Elimination) for that 
  - we'll have several augmented matrices like $\left[ \begin{array}{cc&#124; c} \vert a_{11} & a_{12} & 1 \\\\ a_{21} & a_{22} & 0 \\\\ \end{array} \right]$ and $\left[ \begin{array}{cc&#124; c} \vert a_{11} & a_{12} & 0 \\\\ a_{21} & a_{22} & 1 \\\\ \end{array} \right]$ that we can solve to get $\begin{bmatrix} x_{11} \\\\ x_{21} \\\\ \end{bmatrix}$ and $\begin{bmatrix} x_{12} \\\\ x_{22} \\\\ \end{bmatrix}$
- but we can also put all such vectors $\mathbf x_i$ and $\mathbf e_i$ at the same time
- $\left[ \begin{array}{cc&#124;cc} \vert a_{11} & a_{12} & 1 & 0 \\\\ a_{21} & a_{22} & 0 & 1 \\\\ \end{array} \right]$


Gaussian Elimination:
- so once we have an augmented matrix $\Big[ \ A \; \Big\vert  \; I \ \Big] = \left[ \begin{array}{cc&#124;cc} \vert a_{11} & a_{12} & 1 & 0 \\\\ a_{21} & a_{22} & 0 & 1 \\\\ \end{array} \right]$
- we come from $A$ to $I$  while applying the same actions to the augmented part $I$.
- at the end we should get $\Big[ \ A \; \Big\vert  \; I \ \Big] \to \Big[ \ I \; \Big\vert \; A^{-1} \ \Big]$

Why does it work? 
- suppose you did your elimination on $A$ alone, so you obtained $EA = I$ (assume no row exchanges)
- let's apply $E$ to augmented $\Big[ \ A \; \Big\vert  \; I \ \Big]$.
- $E \times \Big[ \ A \; \Big\vert  \; I \ \Big] = \Big[ \ EA \; \Big\vert \; EI \ \Big] = \Big[ \ I \; \Big\vert \; E \ \Big]$
- what is $E$? Since $EA = I$ we know that it can be only when $E = A^{-1}$
- so we finally have $\Big[ \ I \; \Big\vert  \; A^{-1} \ \Big]$

### [Cramer's Rule](Cramer's_Rule)
- We can compute the inverse of $A$ using the following formula:
- $A^{-1} = \cfrac{1}- where $| A|$ is the [Determinant](Determinant) of $A$ and $C^T$ is the [Cofactors](Cofactors) matrix


## Properties
- $(AB)^{-1} = B^{-1} A^{-1}$ 
- $(A^{-1})^T = (A^T)^{-1}$



{% include matrix-calculator.html mode="inverse" title="Inverse Calculator (Gauss-Jordan)" intro="Put in a matrix. You get the row operations on [A | I] step by step and the inverse back." defaults='{"size":0,"A":[[2,1],[1,3]]}' fallback="Worked example: A = [2, 1; 1, 3] has inverse [0.6, -0.2; -0.2, 0.4]." %}

## See Also

- [Gaussian Elimination](Gaussian_Elimination)
- [Cramer's Rule](Cramer's_Rule)
- [Determinants](Determinants)
- [Matrix Multiplication](Matrix_Multiplication)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
- http://en.wikipedia.org/wiki/Invertible_matrix
- Kurosh A.G., A Course in Higher Algebra (in Russian)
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
