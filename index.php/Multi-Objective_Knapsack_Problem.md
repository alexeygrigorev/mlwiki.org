---
layout: default
permalink: /Multi-Objective_Knapsack_Problem
tags:
- multi-objective-optimization
title: Multi-Objective Knapsack Problem
---

## Multi-Objective Knapsack Problem
This is a [Multi-Objective Optimization](Multi-Objective_Optimization) problem: a variation of uni-objective Knapsack Problem: In this case instead of maximizing profits we look at multiple objectives.


## Project Selection Problem
We want to select projects for investing some money 
- the budget is 900k euros (this this the constraint)

Objectives: 
- Maximize expected profits 
- Maximize the number of employees 

|   Projects $\to$  |  $P_1$  |  $P_2$  |   $P_3$  |  $P_4$  |   Investment, k-euro   |  200  |  300  |  400  |  500 ||   # of employees  |  2  |  3  |  5  |  6 ||   Exp. return, %  |  2.5  |  4.5  |  4  |  2.5 |
For example
- $P_3 + P_4 \leqslant 900$, can employ 11 people


<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/de/moo/knapsack.png" alt="Image">

We see that there are only two interesting solutions
- all other solutions are [dominated](Dominance) by these two





## Worked Example
| Project | Weight | $v_1$ | $v_2$ |
| $a$ | 4 | 10 | 3 |
| $b$ | 5 | 8 | 9 |
| $c$ | 3 | 5 | 6 |
| $d$ | 6 | 11 | 5 |

Capacity 10, maximize both $v_1$ and $v_2$.

Pareto-optimal feasible subsets:
- $\{b, c\}$: weight 8, $(13, 15)$
- $\{a, b\}$: weight 9, $(18, 12)$
- $\{a, d\}$: weight 10, $(21, 8)$

Dominated, e.g.: $\{a, c\}$: weight 7, $(15, 9)$

## See also
- [Multi-Objective Optimization](Multi-Objective_Optimization)
- [Portfolio Management](Portfolio_Management)
- [Waste Utilization Problem](Waste_Utilization_Problem)

## Sources
- [Decision Engineering (ULB)](Decision_Engineering_%28ULB%29)
