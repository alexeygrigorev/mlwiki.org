---
layout: default
permalink: /Outer_Product
tags:
- linear-algebra
title: Outer Product
description: "The outer product of two vectors u and v is the matrix A = uv^T whose entries are all pairwise products u_i v_j: definition, properties, and examples."
last_updated: 2026-12-25
---
## Outer Product
The outer product of two vectors $\mathbf u \in \mathbb R^m$ and $\mathbf v \in \mathbb R^n$ is the $m \times n$ [matrix](Matrix) $A = \mathbf u \mathbf v^T$ whose entries are all pairwise products of the components: $a_{ij} = u_i v_j$.

Example: $\mathbf u = (1, 2, 3)$ and $\mathbf v = (4, 5)$ give $A = \mathbf u \mathbf v^T = \begin{bmatrix} 4 & 5 \\\\ 8 & 10 \\\\ 12 & 15 \end{bmatrix}$.

An outer product always has rank 1 — every row is a multiple of $\mathbf v$ and every column is a multiple of $\mathbf u$ — so outer products are the building blocks of rank-1 matrices.


{% include linear-algebra-explorer.html title="Outer Product Explorer" example="u = (1,2,3) and v = (4,5)" %}

## Rank One Matrices
Suppose we have two vectors $\mathbf u \in \mathbb R^m$ and $\mathbf v \in \mathbb R^n$. Then multiplication $\mathbf u \times \mathbf v^T$ gives us a [matrix](Matrix) $A = \mathbf u \cdot \mathbf v^T$, $A \in \mathbb R^{m \times n}$
- This multiplication produces rank-1 matrices


### Rank 1 Matrices
$$\mathbf u \times \mathbf v^T = \begin{bmatrix}
a \\ b \\ c
\end{bmatrix} \big[1 \ 2 \big] = \begin{bmatrix}
1a & 2a \\ 
1b & 2b \\ 
1c & 2c
\end{bmatrix}$$


## Subspaces
This matrix $A$ is a special matrix: 
- all these rows lie on the same line
- all these columns are same directions 

[Subspaces](Four_Fundamental_Subspaces):
- [Row Space](Row_Space): all [combinations](Combinations) of $\mathbf v$ 
- [Column Space](Column_Space): all combinations of  $\mathbf u$


== Projection Matrices == 
Suppose we want to project to a line $\mathbf u$ 
- then the Projection Matrix $P$ is $P = \cfrac{\mathbf u \mathbf u^T}{\|  \mathbf u\|^2} = \mathbf u \mathbf u^T$
- if $\mathbf u$ is a unit vector, e.g. $\|  \mathbf u \|^2 = 1$
- then the projection matrix is just an outer product of $\mathbf u$ with itself


## See Also

- [Matrix-Matrix Multiplication](Matrix-Matrix_Multiplication)
- [Dot Product](Dot_Product)
- [Matrix Multiplication](Matrix_Multiplication)
- [Vector Spaces](Vector_Spaces)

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
