---
layout: default
permalink: /Flowshop_Problem
tags:
- multi-objective-optimization
title: Flowshop Problem
---

## Flowshop Problem
This is a [Multi-Objective Optimization](Multi-Objective_Optimization) Problem.

Given:
- $M$ products
- $N$ machines
- each product:
  - has to pass through machine once (in the same sequence $1, 2, ..., N$)
  - has some due date 
  - has delay for each machine 

There are two objectives:
- minimize makespan (produce as fast as possible)
- minimize total tardiness (be able to meet deadlines)


## Links
- http://en.wikipedia.org/wiki/Flow_shop_scheduling



## Worked Example
- 3 products: $A, B, C$
- 2 machines: $M_1, M_2$
- processing times:

|   | $M_1$ | $M_2$ |
|---|---|---|
| $A$ | 3 | 2 |
| $B$ | 2 | 4 |
| $C$ | 4 | 1 |

Take sequence $A, B, C$:
- $M_1$ is done with them at 3, 5 and 9
- $M_2$ cannot start before $M_1$ finished the product:
  - $A$: from 3 to 5
  - $B$: from 5 to 9
  - $C$: from 9 to 10
- so the makespan is 10

But for sequence $B, C, A$ the makespan is 11
- so the order of products matters

## See also
- [Multi-Objective Optimization](Multi-Objective_Optimization)
- [Multi-Objective Knapsack Problem](Multi-Objective_Knapsack_Problem)

## Sources
- [Decision Engineering (ULB)](Decision_Engineering_%28ULB%29)
