---
layout: default
permalink: /Cramer's_Rule
tags:
- linear-algebra
title: Cramer's Rule
---
## Cramer's Rule
This is a method for finding a [Matrix Inverse](Inverse_Matrices) and for solving a [System of Linear Equations](System_of_Linear_Equations).


## Finding Inverse
The formula is $A^{-1} = \cfrac{1}{\vert A\vert} C^T$
- $\vert A\vert$ is the [Determinant](Determinant) of $A$
- $C$ is the [Cofactors](Cofactors) [matrix](Matrix) of $A$


### $2 \times 2$ case: Motivation
Let $A$ be an $2 \times 2$ matrix
- $A = \begin{bmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\\\ \end{bmatrix}$
- let's find $A^{-1}$ with Gauss-Jordan elimination (see Inverse Matrices)
  - $\left[ \begin{array}{cc&#124;cc}a_{11} & a_{12} & 1 & 0 \\\\ a_{21} & a_{22} & 0 & 1 \\\\ \end{array} \right] \sim $ row 2: $\text{row $2$} - \cfrac{a_{21}}{a_{11}} \text{row $1$}$
  - $\sim \left[ \begin{array}{cc&#124;cc}a_{11} & a_{12} & 1 & 0 \\\\ 0 & a_{22} - a_{12} \cfrac{a_{21}}{a_{11}} & - \cfrac{a_{21}}{a_{11}} & 1 \\\\ \end{array} \right] \sim $ now divide first row by $a_{11}$ and multiply second by $a_{11}$
  - $\sim \left[ \begin{array}{cc&#124;cc} 1 & \cfrac{a_{12}}{a_{11}} & \cfrac{1}{a_{11}} & 0 \\\\ 0 & a_{11} a_{22} - a_{12} a_{21} & - a_{21} & a_{11} \\\\ \end{array} \right] =$ now note that $a_{11} a_{22} - a_{12} a_{21} = \vert A\vert$, so
  - $ = \left[ \begin{array}{cc&#124;cc} 1 & \cfrac{a_{12}}{a_{11}} & \cfrac{1}{a_{11}} & 0 \\\\ 0 & \vert A\vert & - a_{21} & a_{11} \\\\ \end{array} \right] \sim $ let's divide row 2 by $\vert A\vert$
  - $ \sim \left[ \begin{array}{cc&#124;cc} 1 & \cfrac{a_{12}}{a_{11}} & \cfrac{1}{a_{11}} & 0 \\\\ 0 & 1 & - \cfrac{a_{21}}{\vert A\vert} & \cfrac{a_{11}}{\vert A\vert} \\\\ \end{array} \right] \sim $ now for row 1: $\text{row $1$} - \cfrac{a_{12}}{a_{11}} \text{row $2$}$
  - $ \sim \left[ \begin{array}{cc&#124;cc} 1 & 0 & \cfrac{a_{22}}{\vert A\vert} & - \cfrac{a_{12}}{\vert A\vert} \\\\ 0 & 1 & - \cfrac{a_{21}}{\vert A\vert} & \cfrac{a_{11}}{\vert A\vert} \\\\ \end{array} \right]$
- so $A^{-1} = \cfrac{1}{\vert A\vert} \begin{bmatrix} a_{22} & - a_{12} \\\\ - a_{21} & a_{11} \\\\ \end{bmatrix}$
- now we can note that the Cofactors of $A$ are: $C_{11} = a_{22}, C_{12} = -a_{21}, C_{21} = - a_{12}, C_{22} = a_{11}$
- we can put all [cofactors](Determinants) in one matrix $C = \begin{bmatrix} C_{11} & C_{12} \\\\ C_{21} & C_{22} \\\\ \end{bmatrix} = \begin{bmatrix} a_{22} & -a_{21} \\\\ -a_{12} & a_{11} \\\\ \end{bmatrix} = \begin{bmatrix} a_{22} & - a_{12} \\\\ - a_{21} & a_{11} \\\\ \end{bmatrix}^T$
- this is the same as in the formula for $A^{-1}$, but transposed
- so $A^{-1} = \cfrac{1}{\vert A\vert} C^T$

### General Case: Check
Does it always work? Let's check
- if $A^{-1} = \cfrac{1}{\vert A\vert} C^T$, then $A \cdot C^T = \vert A\vert \cdot I$
- or, $\underbrace{\begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\\\ a_{21} & a_{22} & \cdots & a_{2n} \\\\ \vdots & \vdots & \ddots & \vdots \\\\ a_{n1} & a_{n2} & \cdots & a_{nn} \\\\ \end{bmatrix}}&#95;{A} \underbrace{\begin{bmatrix} C_{11} & C_{21} & \cdots & C_{n1} \\\\ C_{12} & C_{22} & \cdots & C_{n2} \\\\ \vdots & \vdots & \ddots & \vdots \\\\ C_{1n} & C_{2n} & \cdots & C_{nn} \\\\ \end{bmatrix}}&#95;{C^T} = \underbrace{\begin{bmatrix} \vert A\vert & 0 & \cdots & 0 \\\\ 0 & \vert A\vert & \cdots & 0 \\\\ \vdots & \vdots & \ddots & \vdots \\\\ 0 & 0 & \cdots & \vert A\vert \\\\ \end{bmatrix}}&#95;{\vert A\vert \cdot I}$
- so why do we have zeros off the diagonal?
  - $\begin{bmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\\\ \end{bmatrix} \begin{bmatrix} C_{11} & C_{21} \\\\ C_{12} & C_{22} \\\\ \end{bmatrix} = \begin{bmatrix} \boxed{a_{11} C_{11}} + a_{12} C_{12} & a_{11} C_{21} + a_{12} C_{22} \\\\ a_{21} C_{11} + a_{22} C_{12} & a_{21} C_{21} + \boxed{a_{22} C_{22}} \\\\ \end{bmatrix}$
  - need to check that $\text{row $i$} \times \text{cofactor of $i$} = \vert A\vert$
- and $\text{row $i$} \times \text{cofactors of $j$} = 0$ ($i \ne j$)
  - then we'll have $\vert A\vert$ only on the diagonal

$\text{row $i$} \times \text{cofactors of $i$} = \vert A\vert$
- $\text{row $i$} = \begin{bmatrix} a_{i1} & a_{i2} & \cdots & a_{in} \end{bmatrix}$
- $\text{cofactors of $i$} = \begin{bmatrix} C_{i1} \\\\ C_{i2} \\\\ \vdots \\\\ C_{in} \end{bmatrix}$
- so $\text{row $i$} \times \text{cofactors of $i$} = \sum\limits_k a_{ik} C_{ik}$
- note that this is the Cofactors formula for calculating the determinant
- thus, $\text{row $i$} \times \text{cofactors of $i$} = \vert A\vert$

$\text{row $i$} \times \text{cofactors of $j$} = 0$ for $i \ne j$
- let's have a look what this [dot product](Dot_Product) calculates
- take row $i$ of $A$ and row $j$ of $C$ (i.e. column $j$ of $C^T$)
- $\text{row $i$} \times \text{cofactors of $j$} = \begin{bmatrix} a_{i1} & a_{i2} & \cdots & a_{in} \end{bmatrix} \begin{bmatrix} C_{j1} \\\\ C_{j2} \\\\ \vdots \\\\ C_{jn} \end{bmatrix} = \sum\limits_k a_{ik} C_{jk}$
- this is a cofactors formula for a new matrix $A^*$ where the row $i$ of $A$ is copied to row $j$ of $A$. So this new matrix has two equal rows, therefore $\vert  A^* \vert = 0$
- and thus, $\text{row $i$} \times \text{cofactors of $j$} = 0$


so we showed that
- $A \, C^T = \vert A\vert \, I$
- therefore, $A^{-1} = \cfrac{1}{\vert A\vert} C^T$

## Cramer's Rule: Solving $A \mathbf x = \mathbf b$
Now since we can find the inverse of $A^{-1}$, we can solve the system $A \mathbf x = \mathbf b$
- let $A$ be $n \times n$ invertible matrix
- we know that $A^{-1} = \cfrac{1}{\vert A\vert} C^T$, so $\mathbf x = \cfrac{1}{\vert A\vert} C^T \mathbf b$
- let's have a look at the components of $\mathbf x$
  - $x_1 = \cfrac{ (C^T \mathbf b)_1 }{\vert A\vert}$
  - $(C^T \mathbf b)_1  = (\text{column 1 of $C$})^T \mathbf b = C_{11} b_1 + C_{21} b_2 + \ ... $
  - any time we multiply something by cofactors, it's the same as getting a determinant of some matrix
  - in this case, we're calculating the determinant of $B_1$ - matrix $A$ with column 1 replaced with $\mathbf b$ 
  - thus, $x_1 = \cfrac{\vert B_1\vert}{\vert A\vert} = \begin{vmatrix} b_{1} & a_{12} & \cdots & a_{1n} \\\\ b_{2} & a_{22} & \cdots & a_{2n} \\\\ \vdots & \vdots & \ddots & \vdots \\\\ b_{n} & a_{n2} & \cdots & a_{nn} \\\\ \end{vmatrix} / \begin{vmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\\\ a_{21} & a_{22} & \cdots & a_{2n} \\\\ \vdots & \vdots & \ddots & \vdots \\\\ a_{n1} & a_{n2} & \cdots & a_{nn} \\\\ \end{vmatrix}$
- and generally, $x_i = \cfrac{\vert B_i\vert}{\vert A\vert}$ where $B_i$ is $A$ with column $i$ replaced by $\mathbf b$
This is known as the **Cramer's Rule**


### Efficiency
This is known as not very practical method for computing the inverse or for solving the system
- some more computationally efficient methods are [Gaussian Elimination](Gaussian_Elimination) (= [LU Decomposition](LU_Decomposition))


{% include linear-algebra-explorer.html title="Cramer’s Rule Calculator" example="the symbolic 2 × 2 system and column replacement" %}

## Applications
- $2 \times 2$ and $3 \times 3$ systems by hand
- symbolic answers: solution as a formula in the parameters
- theory: solution components are ratios of determinants, rational in the entries of $A$ and $\mathbf b$

## See Also
- [Determinants](Determinants)
- [System of Linear Equations](System_of_Linear_Equations)
- [Gaussian Elimination](Gaussian_Elimination)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
- Strang, G. Introduction to linear algebra.
- http://en.wikipedia.org/wiki/Cramer%27s_rule
