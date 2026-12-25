---
layout: default
permalink: /Matrix-Matrix_Multiplication
tags:
- linear-algebra
title: Matrix-Matrix Multiplication
description: "Matrix-matrix multiplication: multiply an m by n matrix A by an n by p matrix B, entry c_ij = sum_k a_ik b_kj - row by column, column at a time, row at a time, as a sum of outer products, or in blocks."
last_updated: 2026-09-23
---
## Matrix-Matrix Multiplication

| | |
| --- | --- |
| **Definition** | Suppose we multiply an $m \times n$ matrix $A$ by an $n \times p$ matrix $B$: the product $C = AB$ is an $m \times p$ matrix |
| **Entry formula** | $c_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj}$ |
| **Result size** | $m \times p$ |
| **Properties** | Associative: $(AB)C = A(BC)$; distributive: $A(B + C) = AB + AC$; not commutative in general: $AB \ne BA$ |

Suppose we want to multiply $m \times n$ [matrix](Matrix) $A$ on $n \times p$ matrix $B$, we get an $m \times p$ matrix $C$

For each column $\mathbf{b}_j$ of $B$
- we multiply $A$ with $\mathbf{b}_j$ - this is [Matrix-Vector Multiplication](Matrix-Vector_Multiplication), one column at a time
- so each $\mathbf{c}_j$ is a combination of columns of $A$


## Linear Transformation
What is matrix-matrix multiplication in terms of Linear Transformations?
- Let $A$ be an $m \times n$ matrix, 
- then there's a linear transformation $T_A \ : \ \mathbb R^n \to \mathbb R^m$: $T_A(\mathbf x) = A \mathbf x$ where $A \mathbf x$ is [Matrix-Vector Multiplication](Matrix-Vector_Multiplication)
- now let $B$ be an $n \times k$ matrix, then $T_B \ : \ \mathbb R^k \to \mathbb R^n$: $T_B(\mathbf x) = B \mathbf x$
- what is $T_A \circ T_B$? It's $T_A \circ T_B \ : \ \mathbb R^k \to \mathbb R^m $
- $(T_A \circ T_B)(\mathbf x) = T_A \big( T_B(\mathbf x) \big) = T_A \big( B \mathbf x \big) = A \, B \, \mathbf x$
- $AB$ is matrix-matrix multiplication


## Multiplication
We can see matrix by [matrix multiplication](Matrix_Multiplication) from 5 different positions:
- row by column multiplication
- column at a time
- row at a time
- as sum of [outer products](Outer_Product)
- block multiplication

All of them are equivalent and lead to the same result


### Row By Columns
This is usual [dot product](Dot_Product) multiplication: 
- for each row of matrix $A$ we calculate a dot product with each column of matrix $B$
- <img src="http://habrastorage.org/files/bad/3a8/b38/bad3a8b38db64a918543146979adcea0.png" alt="Image">
- $`c_{ij} = (\text{row $i$ of $A$})^T \times (\text{col $j$ of $B$}) = \sum\limits_{k=1}^{n} a_{ik} b_{kj}`$


### Column at a Time
For each column $\mathbf{b}_j$ of $B$ 
- we multiply each column of $A$ with $\mathbf{b}_j$ - like in column at a time for matrix by vector
- <img src="http://habrastorage.org/files/fe8/ffb/fb9/fe8ffbfb9ede4ad18a868024f8e791a1.png" alt="Image">
- $`\mathbf{c}_j = \begin{bmatrix} | & | & & | \\ \mathbf{a}_1 & \mathbf{a}_2 & \cdots & \mathbf{a}_n \\ | & | & & | \end{bmatrix} \times \mathbf{b}_j`$
- so each $\mathbf{c}_j$ is a combination of columns of $A$


### Row at a Time
For each row $\mathbf{a}^T_i$ of $A$
- multiply $\mathbf{a}^T_i$ with each rows of $B$ - like for left vector multiplication
- <img src="http://habrastorage.org/files/9ac/c1a/b9d/9acc1ab9d7784a96b3e42f72fe4f1882.png" alt="Image">
- $\mathbf{c}^T_i = \mathbf{a}^T_i \times B$
- Note that we can see this as Column at a Time case, but transposed:
  - row at a time in $A\times B = C$ is the same as column at a time in $B^T \times A^T = C^T$


### Sum of [Outer Product](Outer_Product)s
For $i$ from 1 to $n$, 
- multiply column of $A$ $\mathbf{a}_i$ by row of $B$ $\mathbf{b}^T_i$
- it gives us a rank-1 matrix - an outer product
- then sum over all $i$
- <img src="http://habrastorage.org/files/c8c/6b7/90c/c8c6b790cafc4240b41015c484fdb4f2.png" alt="Image">
- $C = AB = \sum\limits_{i=1}^n \mathbf{a}_i \mathbf{b}^T_i$


### Block Multiplication
$$AB = \left[ \begin{array}{c| c} A_1 & A_2 \\
\hline
A_3 & A_4
\end{array} \right] \times
\left[ \begin{array}{c| c} B_1 & B_2 \\
\hline
B_3 & B_4
\end{array} \right] =
\left[ \begin{array}{c| c} A_1B_1 + A_2B_3 & A_1B_2 + A_2B_4 \\
\hline
A_3B_1 + A_4B_3 & A_3B_2 + A_4B_4
\end{array} \right] = C$$



## Properties
### Transposition
- $(AB)^T = B^T A^T$
- $(A_1 \cdot \ ... \ \cdot A_n)^T = A_n^T \cdot \ ... \ \cdot A_1^T$


### Inverse Matrices
$(AB)^{-1} = B^{-1} A^{-1}$ 
- [inverse](Inverse_Matrices) of product is product of inverses in the reversed order 
- check: 
  - $AB \times B^{-1} A^{-1} = A \times (B  B^{-1}) \times A^{-1} = A \times I \times A^{-1} A \times A^{-1} = I$
  - $B^{-1} A^{-1} \times AB = B^{-1} \times (A^{-1} A) \times B = B^{-1} \times B = I$


### Row Space and Column Space
Let's show the following:
- $C(A\, B) \subseteq C(A)$
- $R(A \, B) \subseteq R(B)$
- where $C(\cdot)$ is [Column Space](Column_Space) and $R(\cdot)$ is [Row Space](Row_Space)


Image of linear transformation
- first, let's consider a linear transformation of an $m \times n$ matrix $A$
- $T_A \ : \ \mathbb R^n \to \mathbb R^m$ : $T_A(\mathbf x) = A \mathbf x$
- Column Space of $A$ is the image of $T_A$ in $\mathbb R^m$ 


$C(A\, B) \subseteq C(A)$
- let $A$ be an $m \times n$ matrix and $B$ be an $n \times k$
- $A \, B$ corresponds to linear transformation $T_A \circ T_B$
- so need to show that $\text{image}(T_A \circ T_B) \subseteq \text{image}(T_A)$
- <img src="http://habrastorage.org/files/693/fc9/9de/693fc99de6f7493d97e571e0a3b3e0c8.png" alt="Image"> <|  -- etc\alg\matrix-mult-image.png --> 

What about $R(A \, B) \subseteq R(B)$?
- $R(A \, B) = C(B^T A^T) \subseteq C(B^T) = R(B)$



## Implementation
### SQL
Sparse matrix multiplication
```
select a.row_num, b.col_num, sum(a.value * b.value)
  from A a, B b
 where a.col_num = b.row_num
group by a.row_num, b.col_num;
```


### [MapReduce](MapReduce)
- It's easy to implement the SQL expression above in terms of [MapReduce](MapReduce)
- Link [link](https://code.google.com/p/stolzen/source/browse/trunk/courses/coursera/Introduction%20to%20Data%20Science/assignment3/p6_matrixmult.py)


E.g. Apache Flink:

```
matrixA.join(matrixB).where(1).equalTo(0)
       .map(new ProjectJoinResultMapper()).groupBy(0, 1).sum(2)
```


Full code of Matrix Multiplication in Flink: [link](https://github.com/alexeygrigorev/aim3/blob/master/src/main/java/de/tuberlin/dima/aim3/assignment3/MatrixMultiplication.java)




Row by column, step by step. For each row of A we calculate a dot product with each column of B - the stepper does one cell at a time and shows every term with the running sum. Entries and sizes are editable.

<div class="matrix-multiplication" data-matrix-multiplication data-preset="three-by-three">
<p>Example: $\begin{bmatrix} 1 & 2 & 3\\ 4 & 5 & 6\\ 7 & 8 & 10 \end{bmatrix} \cdot \begin{bmatrix} 2 & 0 & 1\\ 1 & 3 & 0\\ 0 & 1 & 2 \end{bmatrix} = \begin{bmatrix} 4 & 9 & 7\\ 13 & 21 & 16\\ 22 & 34 & 27 \end{bmatrix}$. Enable JavaScript to step through the multiplication cell by cell.</p>
</div>
<script src="/assets/js/matrix-multiplication.js" defer></script>

## See Also

- [Matrix Multiplication](Matrix_Multiplication)
- [Matrix-Vector Multiplication](Matrix-Vector_Multiplication)
- [Outer Product](Outer_Product)
- [MapReduce](MapReduce)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
- Kurosh A.G., A Course in Higher Algebra (in Russian)
- [Introduction to Data Science (coursera)](Introduction_to_Data_Science_%28coursera%29)
- Scalable Data Analytics and Data Mining AIM3 (TUB)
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
