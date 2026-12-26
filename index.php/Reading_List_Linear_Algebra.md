---
layout: default
permalink: /Reading_List_Linear_Algebra
tags:
- linear-algebra
title: "Reading List: Linear Algebra"
description: "A first linear algebra reading path on ML Wiki: matrix multiplication, the matrix-matrix product, SVD, outer products, Gram matrices and linear independence."
last_updated: 2026-12-26
---
## Reading List: Linear Algebra

If you're learning linear algebra for the first time, this is a path through the wiki's matrix articles: start with multiplication, then the SVD, the outer product and the Gram matrix, and end with linear independence.

1. [Matrix Multiplication](Matrix_Multiplication) explains how to multiply two matrices and compute each entry of the result, and gives the rules and properties of the product. The article also has an interactive stepper, which you can use to go through the product step by step.
2. [Matrix-Matrix Multiplication](Matrix-Matrix_Multiplication) defines the product of two matrices: the entry formula, the size of the result and the properties: associative, distributive, not commutative in general.
3. [Singular Value Decomposition](Singular_Value_Decomposition) is about the SVD, which factorises a matrix into $A = U \Sigma V^T$, and rank-1 approximation. It also has a worked Python example that includes the reconstruction check.
4. [Outer Product](Outer_Product) is about $A = \mathbf u \mathbf v^T$, where each entry is a product of one element from each vector: $a_{ij} = u_i v_j$. An outer product has rank 1.
5. [Gram Matrices](Gram_Matrices) explains what the Gram matrix of a set of vectors is and defines it as $G = A^T A$. This matrix is symmetric and positive definite. The eigenvalues of G are the squares of the singular values of A.
6. [Linear Independence](Linear_Independence) explains when a set of vectors is independent. It means that the only combination of these vectors that adds up to zero is the trivial one. In matrix form, the vectors are independent exactly when the rank equals the number of vectors.

{% include linear-algebra-explorer.html title="Reading List Matrix Shapes" example="the reading list’s outer-product and Gram-matrix formulas" %}
