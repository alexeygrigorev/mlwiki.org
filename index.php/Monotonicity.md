---
layout: default
permalink: /Monotonicity
tags:
- voting-theory
title: Monotonicity
---
## Monotonicity
The monotonicity is a [Voting Theory](Voting_Theory) criterion/principle that characterizes voting methods for choosing the winner. 


*Monotonicity* is satisfied when:
- if 
  - an alternative $x$ rises or does not fall in the individual ordering and
  - $x$ was preferred to another alternative $y$ before the change in the individual orderings
- then
  - (1) $x$ should still remain at least at the same position
  - (2) if $x$ is a winner, it should remain the winner
  - (note that (1) $\Rightarrow$ (2))


## Theorems
This principle is used in two important Voting Theory theorems:
- [May's Theorem](May's_Theorem)
- [Arrow's Impossibility Theorem](Arrow's_Impossibility_Theorem)


## Methods
Methods that respect Monotonicity:
- [Plurality Voting](Plurality_Voting)
- [Borda's Rule](Borda's_Rule)

Methods that don't respect Monotonicity
- [Two-Round Voting](Two-Round_Voting)
- [Condorcet's Rule](Condorcet's_Rule)





## Worked Example
$N = 12$ voters, $A = \{ x, y, z \}$, [Plurality Voting](Plurality_Voting)

Votes:
- 5 votes $x > y > z$
- 4 votes $y > x > z$
- 3 votes $z > y > x$

First places: $x$ 5, $y$ 4, $z$ 3
- $x$ wins

Change: 2 votes $z > y > x$ become $x > z > y$ ($x$ is raised)
- first places: $x$ 7, $y$ 4, $z$ 1
- $x$ wins again

## See also
- [May's Theorem](May's_Theorem)
- [Arrow's Impossibility Theorem](Arrow's_Impossibility_Theorem)
- [Plurality Voting](Plurality_Voting)
- [Borda's Rule](Borda's_Rule)
- [Separability](Separability)

## Sources
- [Decision Engineering (ULB)](Decision_Engineering_%28ULB%29)
