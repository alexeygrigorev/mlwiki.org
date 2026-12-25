---
layout: default
permalink: /Physical_Query_Plan_Optimization
tags:
- database-systems-architecture
- greedy-algorithms
- optimization
- relational-databases
title: Physical Query Plan Optimization
---
## [Physical Query Plan](Query_Plan#physical-query-plan) Optimization
<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/query-processing-3rd.png" alt="Image">

Translating SQL to RA expression is the first step in [Query Processing](Query_Processing) Pipeline
- Input: Optimized Logical [Query plan](Query_Plan) - expression in Extended [Relational Algebra](Relational_Algebra)
- Output: Optimized Physical Query Plan - expression in Relational algebra with each node assigned some [physical algorithm](Physical_Operators_%28databases%29)


## Cost-Based Plan Selection
We need to select the optimal plan based on 
- Cost of Physical Operators and 
- on [estimated cost of subqueries](Query_Result_Size_Estimation)

This is an Optimization Problem
- One of the possible approaches is Greedy Algorithms


## Greedy Algorithm
At each step we choose the operation with least local cost

Bottom-up approach:
- first assign physical operators to leaves 
- then to parents of the leaves 
- then to their parents 
- and so on
- at each step choose an operator that gives the lowest cost
- for join operators use a [gredy algorithm for join ordering](Join_Ordering#greedy-algorithm)

### Limitations
Doesn't take into account the properties of the output of an operator

Consider this example:
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/plan-selection-bad.png" alt="Image">
- suppose optimized sort-merge join is not available - not enough memory
- so the Greedy algorithm decides to use hash-based join (recall that its output is not sorted)
- we could've taken slightly more expensive sort-merge join 
  - but instead of 3-pass duplicate elimination we'd just need one pass for $\delta$
  - which would give us overall lower total cost


## Exercises
<!-- Main: Query Plan Selection Exercises -->


## Applications
Runs inside every relational DBMS after logical optimization. It decides e.g.:
- whether a join is executed as a nested loop, a sort merge join or a hash join
- whether an index is used to read a table

These choices decide the runtime of queries over large tables.

## See also
- Query Plan
- Physical Operators (databases)
- Query Result Size Estimation
- Join Ordering
- [Pipelining](Pipelining)

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
