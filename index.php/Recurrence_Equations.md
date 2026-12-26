---
layout: default
permalink: /Recurrence_Equations
tags:
- linear-algebra
title: Recurrence Equations
---

## Recurrence Equations
A *difference equation*, or *recurrence equation*, 

Examples:
- Fibonacci Numbers:
- $F_n = F_{n - 1} + F_{n-2}$

[Eigendecomposition](Eigendecomposition) is a good way of solving these equations 

Links:
- https://ccrma.stanford.edu/~jos/fp/Difference_Equation_I.html
- http://en.wikipedia.org/wiki/Recurrence_relation

## Worked Example
$F_{n} = F_{n-1} + F_{n-2}$, $F_0 = 0$, $F_1 = 1$:
$F_2 = 1$, $F_3 = 2$, $F_4 = 3$, $F_5 = 5$, i.e. $0, 1, 1, 2, 3, 5, ...$


{% include linear-algebra-explorer.html title="Fibonacci Recurrence Stepper" example="F₀ = 0, F₁ = 1 and Fₙ = Fₙ₋₁ + Fₙ₋₂" %}

## Applications
- running times of recursive algorithms are recurrences: $T(n) = 2 T(n/2) + n$ and similar
- population models: next period size from the previous periods
- interest and loans: balance $=$ previous balance $+$ interest $-$ payment, a first order recurrence

## See Also
- [Eigenvalues and Eigenvectors](Eigenvalues_and_Eigenvectors)
- [Tridiagonal Matrix](Tridiagonal_Matrix)
- [Homogeneous Systems of Linear Equations](Homogeneous_Systems_of_Linear_Equations)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
