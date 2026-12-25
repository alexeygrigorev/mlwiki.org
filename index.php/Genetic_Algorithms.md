---
layout: default
permalink: /Genetic_Algorithms
tags:
- optimization
title: Genetic Algorithms
---

## Genetic Algorithms
This is a group of algorithms that aim at solving [Optimization](Optimization) problems with ideas borrowed from biology (evolutions)

General idea:
- start with a population of potential solutions 
- score each solution
- select the best (only the best "survive")
- perform some random mutations ([permutations](Permutations), etc)
- combine the solutions in hope to get a better one (cross-over)
- repeat for several generations 



## Worked example
maximize $f(x) = x^2$ over 4-bit strings ($x$ from 0 to 15). population of four:

- 0011 = 3, fitness 9
- 0101 = 5, fitness 25
- 1001 = 9, fitness 81
- 0110 = 6, fitness 36

two best: 1001 (81) and 0110 (36). cross-over after the second bit:
- first two bits of 1001 + last two bits of 0110: 1010 = 10, fitness 100
- first two bits of 0110 + last two bits of 1001: 0101 = 5, fitness 25

new best: 1010, fitness 100 (previous best was 81). continue with the next generation from here

## Complexity
$g$ - number of generations, $p$ - population size, $f$ - cost of scoring one solution

- one generation: score $p$ solutions, select the best, create $p$ new ones (mutation + cross-over)
- scoring dominates: $O(p \cdot f)$ per generation if mutation and cross-over are cheap next to scoring
- total: $O(g \cdot p \cdot f)$
- no guarantee that the best found solution is optimal: it is a heuristic, the result depends on the random choices

## Variants
- genetic programming: solutions are programs / expression trees instead of fixed-length strings. cross-over swaps subtrees of two parents
- evolution strategies: solutions are real-valued vectors, mutation adds random noise from a normal distribution, selection keeps the best offspring only

## Applications
This model is successfully applied in many domains:
- in [Process Mining](Process_Mining): [Genetic Process Miner](Genetic_Process_Miner)


## Sources
- [Business Process Management (ULB)](Business_Process_Management_%28ULB%29)
