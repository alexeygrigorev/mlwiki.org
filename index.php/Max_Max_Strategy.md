---
layout: default
permalink: /Max_Max_Strategy
tags:
- decision-under-uncertainty
- game-theory
title: Max Max Strategy
---
## Max Max
How to choose an alternative? 
- in [Game Theory](Game_Theory)
- in [Decision Under Uncertainty](Decision_Under_Uncertainty)


Idea: Extreme Optimism
- the opposite of [Max Min Strategy](Max_Min_Strategy)
- Base your choice on the best situation that can happen 
- and maximize the consequences in the best case
- $\max_{a \in A} \max_{e \in E} c(a, e)$


### Example: [Decision Under Uncertainty](Decision_Under_Uncertainty)
|   $c$  |  $e_1$  |  $e_2$  |  $e_3$  |  max  |   |   $a_1$   |  40  |  70  |  -20  |  70   |  best case for $a_1$ ||   $a_2$   |  -10  |  40  |  100  |  <font color="red">100</font>  |  best case for $a_2$ ||   $a_3$   |  20  |  40  |  -5  |  40  |  best case for $a_3$ ||   |   |      |   max   |  100  |  $\to a_2$ |


{% include decision-table-explorer.html title="Decision Table Explorer" config='{"rows":["a1","a2","a3"],"cols":["e1","e2","e3"],"cells":[[40,70,-20],[-10,40,100],[20,40,-5]],"focus":"maxmax"}' %}

### Advantages and Disadvantages
Same as for Max Min Strategy

Downsides
- bad use of information
- no compensation between different consequences 

Advantages:
- no need for rich scale, ordinal scale is enough



## Variants
Other criteria for [Decision Under Uncertainty](Decision_Under_Uncertainty), same decision table:

- [Max Min Strategy](Max_Min_Strategy) - extreme pessimism
- [Hurwitz's Index](Hurwitz's_Index) - between the extreme pessimism and the extreme optimism
- [Min Max Regret Strategy](Min_Max_Regret_Strategy) - when we want to minimize the regret of a missed opportunity
- [Laplace Rule](Laplace_Rule) - the principle of insufficient reasoning

## See also
- [Max Min Strategy](Max_Min_Strategy)
- [Laplace Rule](Laplace_Rule)
- [Decision Under Uncertainty](Decision_Under_Uncertainty)

## Sources
- [Decision Engineering (ULB)](Decision_Engineering_%28ULB%29)
