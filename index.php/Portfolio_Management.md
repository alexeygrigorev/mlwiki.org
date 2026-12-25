---
layout: default
permalink: /Portfolio_Management
tags:
- multi-objective-optimization
title: Portfolio Management
---

## Portfolio Management
This is a [Multi-Objective Optimization](Multi-Objective_Optimization) Problem.

Given:
- capital $K$ to invest into equities
- objectives:
  - maximize expected return (average of past returns)
  - minimize risk ([variance](Variance))

<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/de/moo/portfolio-mgmt.png" alt="Image">

We see that the solutions showed with a red line are the best alternatives:
- they are called the pareto-optimal set of alternatives



## Worked Example
Two equities, uncorrelated returns:

|   | Return | Std. dev. |
| $X$ | 10% | 20% |
| $Y$ | 6% | 10% |

Portfolio: half $X$, half $Y$
- return: $0.5 \cdot 10\% + 0.5 \cdot 6\% = 8\%$
- variance: $0.5^2 \cdot 0.20^2 + 0.5^2 \cdot 0.10^2 = 0.0125$
- std. dev.: $\sqrt{0.0125} \approx 11.2\%$

Less return than $X$ alone, much less risk than $X$ alone.

## See also
- [Multi-Objective Optimization](Multi-Objective_Optimization)
- [Multi-Objective Knapsack Problem](Multi-Objective_Knapsack_Problem)
- [Dominance](Dominance)

## Sources
- [Decision Engineering (ULB)](Decision_Engineering_%28ULB%29)
