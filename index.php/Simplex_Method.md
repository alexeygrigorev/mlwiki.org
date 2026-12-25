---
layout: default
permalink: /Simplex_Method
tags:
- optimization
title: Simplex Method
---

## Simplex Method

The simplex method (Dantzig, 1947) solves a
[Linear Programming](Linear_Programming) problem by walking along the
edges of the feasible region from vertex to vertex. At every vertex it
checks the neighbouring vertices: if one of them gives a better value of
the objective, it moves there; if none does, the current vertex is the
optimum. The walk is finite because the region has finitely many
vertices and the objective strictly improves at every non-degenerate
step.

## Standard Form and Slack Variables

The method works on the form: maximize $c \cdot x$ subject to
$Ax \le b$, $x \ge 0$, with $b \ge 0$. Each inequality gets a *slack
variable* that absorbs the unused part of the resource:

$$a_{i1} x_1 + \dots + a_{in} x_n + s_i = b_i, \qquad s_i \ge 0$$

A *basic feasible solution* sets all non-basic variables to zero and
reads the basic ones off the right-hand sides. Basic feasible solutions
are exactly the vertices of the feasible region. With $b \ge 0$ the
all-slack basis ($x = 0$, $s = b$) is feasible, so the walk can start at
the origin. A problem with a negative $b_i$ first needs a Phase I that
finds a feasible vertex; the stepper below reports such problems instead
of starting.

## The Tableau

The tableau is the bookkeeping of one vertex: one row per constraint,
one column per variable (decision and slack), the right-hand side, and
an objective row at the bottom that holds the negative objective
coefficients and the current value of $z$.

One iteration (a *pivot*) is:

- Choose an *entering* variable: a non-basic variable whose objective-row
  coefficient is negative, so raising it raises $z$
- Choose a *leaving* variable by the ratio test: the basic variable whose
  constraint tightens first as the entering variable grows, so the walk
  stops at the next vertex instead of leaving the region
- Pivot on their intersection: solve the leaving row for the entering
  variable and substitute it into all other rows

The stepper below uses Bland's rule: among the candidates it always
takes the smallest index, for both the entering and the leaving
variable. Any correct choice rule reaches the optimum; Bland's rule
additionally cannot cycle on degenerate problems.

## Worked Example

The Wyndor Glass Co. problem from
[Linear Programming](Linear_Programming): maximize $3x_1 + 5x_2$
subject to $x_1 \le 4$, $2x_2 \le 12$, $3x_1 + 2x_2 \le 18$.

- Start: basis $(s_1, s_2, s_3)$, vertex $(0, 0)$, $z = 0$
- $x_1$ enters, $s_1$ leaves: vertex $(4, 0)$, $z = 12$
- $x_2$ enters, $s_3$ leaves: vertex $(4, 3)$, $z = 27$
- $s_1$ enters, $s_2$ leaves: vertex $(2, 6)$, $z = 36$
- The objective row now has no negative coefficient: $(2, 6)$ is optimal

{% include simplex-stepper.html %}

## Degeneracy and Cycling

A vertex is *degenerate* when more constraints meet there than the
dimension requires, so one of the basic variables is zero and a pivot
can change the basis without moving the vertex or improving $z$. A careless
choice rule can then loop through bases forever (cycling); Beale's 1955
example does exactly this to the most-negative-coefficient rule. Bland's
rule (smallest indices) provably never cycles, at the price of sometimes
taking more iterations.

## Complexity

The number of vertices can be exponential in the size of the problem,
and the Klee–Minty cube (1972) forces the classical rule through all of
them, so the simplex method is exponential in the worst case. In
practice it takes a number of iterations close to the number of
constraints, which is why it is still in use; polynomial alternatives
exist (the ellipsoid method, interior point methods) and win on very
large problems.

## See Also

- [Linear Programming](Linear_Programming)
- [Optimization](Optimization)
