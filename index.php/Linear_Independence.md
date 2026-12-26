---
layout: default
permalink: /Linear_Independence
tags:
- linear-algebra
title: Linear Independence
description: "Vectors are linearly independent if the only linear combination giving the zero vector is the trivial one: definition, tests, and relation to rank and determinants."
last_updated: 2026-12-25
---
## Linear Independence
Vectors $\mathbf x_1, \mathbf x_2, \dots, \mathbf x_n$ are *linearly independent* if the only linear [combination](Combinations) of them that gives the zero vector $\mathbf 0$ is the trivial one:
- $c_1 \mathbf x_1 + c_2 \mathbf x_2 + \dots + c_n \mathbf x_n = \mathbf 0$ only when $c_1 = c_2 = \dots = c_n = 0$
- if a combination with some $c_i \ne 0$ gives $\mathbf 0$, the vectors are *linearly dependent*, and at least one of them is a combination of the others

Example: $\mathbf v_1 = (1, 0)$ and $\mathbf v_2 = (0, 1)$ are independent — $c_1 \mathbf v_1 + c_2 \mathbf v_2 = (c_1, c_2) = \mathbf 0$ forces $c_1 = c_2 = 0$. Adding $\mathbf v_3 = (1, 1)$ makes the set dependent: $\mathbf v_1 + \mathbf v_2 - \mathbf v_3 = \mathbf 0$ with nonzero coefficients.

Taken as columns of a [matrix](Matrix) $A$, vectors are independent exactly when $A \mathbf x = \mathbf 0$ has only the zero solution, i.e. when $\text{rank } A = n$ (see Matrices below).



{% include linear-algebra-explorer.html title="Linear Independence Tester" example="the vectors (1,0), (0,1), and the optional (1,1)" %}

### Examples
Example 1
- suppose we have a vector $v_1$ and a vector $v_2 = c \cdot v_1$
- <img src="/assets/images/habrastorage/807633b501c745a595e6a0a12277cedb.png" alt="Image">
- this system is dependent 

Zero vector always means a dependence 
- suppose we have vector $v_1 \ne \mathbf 0$ and $v_2 = \mathbf 0$
- $0 \mathbf v_1 + c \mathbf v_2 = \mathbf 0$ for any $c$ 


Example 2 
- suppose we have a system of two independent vectors $v_1$ and $v_2$ in $\mathbb R^2$ 
- <img src="/assets/images/habrastorage/946d4f5d4d424e449407115d672c2a69.png" alt="Image">
- what happens if we add 3rd vectors $v_3$? 
- <img src="/assets/images/habrastorage/13efdc9f56154152b8a62bcc7061f8d6.png" alt="Image">
- the system is no longer dependent - we always can express $v_3$ in terms of $v_1$ and $v_2$ and when we add them, we'll have 0
- so if the number of vectors is greater than the dimensionality of these vectors, the system cannot be independent


### Matrices
Columns of a [matrix](Matrix) $A$ are independent if the [Nullspace](Nullspace) $N(A)$ contains only $\mathbf 0$
- otherwise the columns are dependents
- Why? recall that $N(A)$ contains the solutions to the [system $A\mathbf x = \mathbf 0$](Homogeneous_Systems_of_Linear_Equations) 
  - so there's a combination of columns with coefficients $\mathbf x$ that is equal to $\mathbf 0$ 
- It's related to rank as well: 
  - if $r = n$,  then there are no free variables and $N(A) = \{ \, \mathbf 0 \, \}$
  - if $r < n$, there are free variables and $\vert  N(A) \vert > 1$


## See Also

- [Vector Spaces](Vector_Spaces)
- [Basis (Linear Algebra)](Basis_(Linear_Algebra))
- [Nullspace](Nullspace)
- [Column Space](Column_Space)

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
