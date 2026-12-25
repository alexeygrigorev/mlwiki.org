---
layout: default
permalink: /Recurrence_Equation
tags:
- discrete-mathematics
- algorithms
title: Recurrence Equation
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


## Worked example
Fibonacci recurrence: $F_n = F_{n-1} + F_{n-2}$, with $F_0 = 0$, $F_1 = 1$

- $F_2 = F_1 + F_0 = 1 + 0 = 1$
- $F_3 = F_2 + F_1 = 1 + 1 = 2$
- $F_4 = F_3 + F_2 = 2 + 1 = 3$
- $F_5 = F_4 + F_3 = 3 + 2 = 5$

first six values: 0, 1, 1, 2, 3, 5. each new value needs the two previous ones, so the values are computed in order

## See also
- [Divide and Conquer](Divide_and_Conquer)
- [Eigendecomposition](Eigendecomposition)
- [Graphs](Graphs)

## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)