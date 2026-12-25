---
layout: default
permalink: /Matrix_Multiplication
tags:
- linear-algebra
title: Matrix Multiplication
description: "Matrix multiplication: the row-by-column rule for the product of two matrices, when the product is defined, its properties, and worked examples."
last_updated: 2026-09-23
---
## Matrix Multiplication

| | |
| --- | --- |
| **Definition** | A [Matrix](Matrix) can be multiplied by a scalar, by a vector, or by another matrix |
| **By a scalar** | $(cA)&#95;{ij} = c \cdot a&#95;{ij}$: every entry of $A$ is multiplied by $c$ |
| **By a vector** | See [Matrix-Vector Multiplication](Matrix-Vector_Multiplication) |
| **By a matrix** | See [Matrix-Matrix Multiplication](Matrix-Matrix_Multiplication) |

A [Matrix](Matrix) can be multiplied
- by a scalar
- by a vector: [Matrix-Vector Multiplication](Matrix-Vector_Multiplication)
- by another matrix [Matrix-Matrix Multiplication](Matrix-Matrix_Multiplication)



## Scalar Multiplication
To multiply a matrix on scalar, multiply each element $a_{ij}$ of the matrix on this scalar:

$A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n}\\\\ a_{21} & a_{22} & \cdots & a_{2n}\\\\ \vdots & \vdots &  \ddots & \vdots \\\\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}$, then
$$c \cdot A \begin{bmatrix}
c \cdot a_{11} & c \cdot a_{12} & \cdots & c \cdot  a_{1n}\\ 
c \cdot a_{21} & c \cdot a_{22} & \cdots & c \cdot  a_{2n}\\ 
 \vdots & \vdots &  \ddots & \vdots  \\ 
c \cdot a_{m1} & c \cdot a_{m2} & \cdots & c \cdot  a_{mn}
\end{bmatrix}$$


## Rules and Properties
- defined when columns of $A$ = rows of $B$: $(m \times n)$ by $(n \times p)$ gives $(m \times p)$
- $c_{ij} = \sum_k a_{ik} b_{kj}$: row $i$ of $A$ dot column $j$ of $B$
- associative: $(AB)C = A(BC)$; distributive: $A(B + C) = AB + AC$; not commutative in general: $AB \ne BA$
- identity: $A I = I A = A$

Row by column, step by step. For each row of A we calculate a dot product with each column of B - the stepper does one cell at a time and shows every term with the running sum. Entries and sizes are editable.

<div class="matrix-multiplication" data-matrix-multiplication data-preset="worked-example">
<p>Worked example: $\begin{bmatrix} 2 & 5\\\\ 1 & 3 \end{bmatrix} \cdot \begin{bmatrix} 1 \\\\ 2 \end{bmatrix} = \begin{bmatrix} 12 \\\\ 7 \end{bmatrix}$. Enable JavaScript to step through the multiplication cell by cell.</p>
</div>
<script src="/assets/js/matrix-multiplication.js" defer></script>

## See Also

- [Matrix-Matrix Multiplication](Matrix-Matrix_Multiplication)
- [Matrix-Vector Multiplication](Matrix-Vector_Multiplication)
- [Outer Product](Outer_Product)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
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
