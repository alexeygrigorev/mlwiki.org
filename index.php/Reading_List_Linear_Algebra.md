---
layout: default
permalink: /Reading_List_Linear_Algebra
tags:
- linear-algebra
title: Reading List: Linear Algebra
description: "A first linear algebra reading path on ML Wiki: matrix multiplication, the matrix-matrix product, SVD, outer products, Gram matrices and linear independence, in reading order."
last_updated: 2027-01-02
published: false
---
## Reading List: Linear Algebra

If this is your first pass through linear algebra, read the wiki's six matrix articles below in this order. They start with multiplication, continue with the SVD, the outer product and the Gram matrix, and end with linear independence.

1. [Matrix Multiplication](Matrix_Multiplication) explains how to multiply two matrices entry by entry, with the rules of the product and its properties. There's also an interactive stepper that walks through the product.
2. [Matrix-Matrix Multiplication](Matrix-Matrix_Multiplication) covers the product of two matrices in full, on its own page.
3. [Singular Value Decomposition](Singular_Value_Decomposition) covers the SVD factorisation $A = U \Sigma V^T$ and rank-1 approximation. It also has a worked Python example that includes the reconstruction check.
4. [Outer Product](Outer_Product) is about $A = \mathbf u \mathbf v^T$, where every entry is a pairwise product, $a_{ij} = u_i v_j$. Outer products are the rank-1 building blocks.
5. [Gram Matrices](Gram_Matrices) introduces the Gram matrix $G = A^T A$ of a set of vectors. It's symmetric and positive definite, and it's connected to the SVD.
6. [Linear Independence](Linear_Independence) defines a set of vectors as independent when only the trivial combination gives zero. It also shows the matrix form and how independence is connected to rank.
