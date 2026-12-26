---
layout: default
permalink: /Linear_Algebra
tags:
- linear-algebra
title: Linear Algebra
---

## Linear Algebra
The fundamental problem of Linear Algebra is solving a [System of Linear Equations](System_of_Linear_Equations)
- [Matrices](Matrix) are the main building blocks of linear algebra
- The easiest way to solve a system is [Gaussian Elimination](Gaussian_Elimination)
  - its byproduct is [LU Decomposition](LU_Decomposition)
- A system $A \mathbf x = \mathbf 0$ is called [homogeneous](Homogeneous_Systems_of_Linear_Equations) 
- Matrices form [Vector Spaces](Vector_Spaces) and have subspaces. 
  - There are [Four Fundamental Subspaces](Four_Fundamental_Subspaces)
  - [Column Space](Column_Space), [Row Space](Row_Space), [Nullspace](Nullspace) and left Nullspace
  - each (sub)space have a [basis](Basis_%28Linear_Algebra%29)
- by knowing the Rank we can know the dimensionality of these subspaces


{% include linear-algebra-explorer.html title="Homogeneous System and Rank Explorer" example="the overview’s symbolic homogeneous system A x = 0" %}

## Applications
- graphics: $3 \times 3$ and $4 \times 4$ matrices rotate / scale / project objects
- ML: $X \mathbf w$ for predictions, SVD of $X$ for PCA
- engineering systems: $A \mathbf x = \mathbf b$ with $A$ from a circuit or a structure

## See Also
- [Matrix](Matrix)
- [Vector Spaces](Vector_Spaces)
- [Determinants](Determinants)
- [Eigenvalues and Eigenvectors](Eigenvalues_and_Eigenvectors)
- [Singular Value Decomposition](Singular_Value_Decomposition)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
- Kurosh A.G., A Course in Higher Algebra (in Russian)
