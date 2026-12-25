---
layout: default
permalink: /Linear_Programming
tags:
- optimization
title: Linear Programming
---

## Linear Programming

An LP problem: maximize (or minimize) a linear function subject to
linear inequalities. No products or powers of the variables are allowed
anywhere. The function is the *objective*, the inequalities are the
*constraints*, and the points that satisfy all of them form the
*feasible region*. LP is the
workhorse of [Optimization](Optimization): production planning, diet and
blending problems, transportation and assignment problems are all stated
and solved as LPs.

## Formulation

The form used on this page is

- maximize $c_1 x_1 + \dots + c_n x_n$
- subject to $a_{i1} x_1 + \dots + a_{in} x_n \le b_i$ for each constraint $i$
- and $x_1, \dots, x_n \ge 0$

Three facts drive everything else:

- The feasible region is a convex polytope (possibly empty or unbounded)
- If an optimum exists, it is attained at a vertex of the region
- So an algorithm only has to search the vertices, and there are finitely
  many of them, even though the region itself has infinitely many points

A problem with no feasible point is *infeasible*. A problem whose
objective grows past every bound along the region is *unbounded*. Both
cases are answers, not errors: a solver has to detect and report them.

## Example

The Wyndor Glass Co. problem is the standard textbook example. A glass
company makes two products, doors ($x_1$) and windows ($x_2$), in three
plants. Profit is $3$ per door and $5$ per window, in hundreds of dollars:

- maximize $3x_1 + 5x_2$
- $x_1 \le 4$ (plant 1: at most 4 doors)
- $2x_2 \le 12$ (plant 2: at most 6 windows)
- $3x_1 + 2x_2 \le 18$ (plant 3: shared capacity)
- $x_1, x_2 \ge 0$

## Graphical Method

With two variables the region can be drawn, and the optimum found by
inspection: draw each constraint as a half-plane, intersect them, list
the vertices, and evaluate the objective at each vertex. The dashed
lines in the picture are level sets of the objective, $3x_1 + 5x_2 = z$
for growing $z$; the optimum is the last vertex the lines touch before
leaving the region.

{% include lp-visualizer.html preset="wyndor" %}

For this problem the vertices give $z = 0, 12, 27, 36, 30$, so the
optimum is $x_1 = 2$, $x_2 = 6$ with $z = 36$: make 2 doors and 6 windows.

The graphical method stops working at three variables. The method that
scales is the [Simplex Method](Simplex_Method), which walks from vertex
to vertex along the edges of the region, improving the objective at
every step, and stops at a vertex where no neighbour is better.

## Methods and Solvers

- The [Simplex Method](Simplex_Method) (Dantzig, 1947) is the classical
  algorithm and still the one most solvers are built around
- Interior point methods (Karmarkar, 1984) move through the interior of
  the region instead of along its edges and are preferred for very large
  sparse problems
- In code, LP is a library call: `scipy.optimize.linprog` in Python,
  `lpSolve` in R, and the commercial solvers Gurobi and CPLEX for
  industrial sizes

## See Also

- [Simplex Method](Simplex_Method)
- [Optimization](Optimization)
- [Gradient Descent](Gradient_Descent)
