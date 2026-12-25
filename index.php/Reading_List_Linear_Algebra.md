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

The six pages below are the wiki's matrix articles in reading order, for a first pass through linear algebra. Multiplication comes first. Then the SVD, the outer product and the Gram matrix. Linear independence is last.

1. [Matrix Multiplication](Matrix_Multiplication): how two matrices are multiplied entry by entry, the rules of the product and its properties. The page has an interactive stepper that walks through the product.
2. [Matrix-Matrix Multiplication](Matrix-Matrix_Multiplication): the product of two matrices in full, on its own page.
3. [Singular Value Decomposition](Singular_Value_Decomposition): the SVD factorisation $A = U \Sigma V^T$, rank-1 approximation, and a worked Python example with the reconstruction check.
4. [Outer Product](Outer_Product): the outer product $A = \mathbf u \mathbf v^T$. All entries are pairwise products, $a_{ij} = u_i v_j$. Outer products are the rank-1 building blocks.
5. [Gram Matrices](Gram_Matrices): the Gram matrix $G = A^T A$ of a set of vectors. It is symmetric and positive definite, and it connects to the SVD.
6. [Linear Independence](Linear_Independence): a set of vectors is independent when only the trivial combination gives zero. The page gives the matrix form and the connection to rank.
