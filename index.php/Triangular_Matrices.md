---
layout: default
permalink: /Triangular_Matrices
tags:
- linear-algebra
title: Triangular Matrices
description: "A triangular matrix is a square matrix whose entries on one side of the main diagonal are all zero: upper and lower triangular matrices and solving systems with them."
last_updated: 2026-12-25
---

## Triangular Matrices
A triangular matrix is a square [matrix](Matrix) whose entries on one side of the main diagonal are all zero:
- *upper triangular*: $a_{ij} = 0$ for $i > j$, e.g. $\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \end{bmatrix}$
- *lower triangular*: $a_{ij} = 0$ for $i < j$, e.g. $\begin{bmatrix} 1 & 0 & 0 \\\\ 2 & 4 & 0 \\\\ 3 & 5 & 6 \end{bmatrix}$

The determinant of a triangular matrix is the product of its diagonal entries, $\det A = a_{11} a_{22} \cdots a_{nn}$, so it is invertible exactly when no diagonal entry is zero. A system $A \mathbf x = \mathbf b$ with triangular $A$ needs no elimination: it is solved by back substitution (upper triangular) or forward substitution (lower triangular).

Example: solve $\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \end{bmatrix} \mathbf x = \begin{bmatrix} 5 \\\\ 6 \end{bmatrix}$. The last row gives $3y = 6$, so $y = 2$; substituting back into the first row, $2x + 2 = 5$, so $x = 1.5$.

A [tridiagonal matrix](Tridiagonal_Matrix) is a special case: nonzero entries only on the main diagonal and the two diagonals next to it.

Unit-triangular matrices have ones on the diagonal

Properties 
- Inverse of upper (lower) is upper (lower)
- Product of two upper (lower) matrices is upper (lower)
- Inverse of unit upper (lower) is also unit upper (lower)
- Product of two unit upper (lower) matrices is also unit upper (lower)


{% include matrix-calculator.html mode="triangular" title="Triangular System Solver" intro="Put in a triangular matrix and a right-hand side. You get every substitution step and the solution back." defaults='{"kind":0,"size":0,"A":[[2,1],[0,3]],"b":[5,6]}' fallback="Worked example: [2, 1; 0, 3] x = (5, 6). The last row gives y = 6 / 3 = 2, then x = (5 - 2) / 2 = 1.5." %}

## See Also

- [Tridiagonal Matrix](Tridiagonal_Matrix)
- [Matrix](Matrix)
- [Determinants](Determinants)
- [Gaussian Elimination](Gaussian_Elimination)

## Sources
- [Matrix Computations (book)](Matrix_Computations_%28book%29)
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
