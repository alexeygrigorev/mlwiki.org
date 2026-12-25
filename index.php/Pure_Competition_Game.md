---
layout: default
permalink: /Pure_Competition_Game
tags:
- game-theory
title: Pure Competition Game
---
## Pure Competition Game
This is a type of game is the [Game Theory](Game_Theory) where players have exactly opposite interests 
- In such games there should be precisely two players (otherwise they couldn't have the opposite interests)

So a pure competition game is where
- $a \in A, u_1(a) + u_2(a) = c$
- means that if somebody wins, another player loses exactly the amount the first player wins
- this is also called  constant sum game
- if $c$ = 0, a game is called a *[zero sum game](Zero_Sum_Game)* 


## Zero Sum Games
### Matching Pennies
This is a zero-sum game

Rules:
- $p_1$ wants to match, $p_2$ - to mismatch
- each player tosses a coin and record what they have: heads or tails
- if both have the same, $p_1$ wins, $p_2$ looses
- if both have different, $p_1$ looses, $p_2$ wins

Payoff [matrix](Matrix):

|    |  Head  |  Tail  |   Head   |  (1, -1)  |  (-1, 1)  ||   Tail   |  (-1, 1)  |  (1, -1) |

Change the payoffs and check that there is still no pure-strategy equilibrium:

<div class="payoff-explorer" data-payoff-explorer data-config='{"title":"Matching Pennies","rowPlayer":"Player 1","colPlayer":"Player 2","rowStrategies":["Head","Tail"],"colStrategies":["Head","Tail"],"cells":[[1,-1],[-1,1],[-1,1],[1,-1]]}'>
<table>
<tr><th></th><th>Head</th><th>Tail</th></tr>
<tr><th>Head</th><td>(1, -1)</td><td>(-1, 1)</td></tr>
<tr><th>Tail</th><td>(-1, 1)</td><td>(1, -1)</td></tr>
</table>
<p>Enable JavaScript to change the payoffs and compute the best responses, dominated strategies and Nash equilibria.</p>
</div>
<script src="/assets/js/payoff-matrix-explorer.js" defer></script>

In this game there's no [Nash Equilibrium](Nash_Equilibrium):
- if $p_2$ knows that $p_1$ plays $H$ he will play $H$
- then if $p_1$ knows that $p_2$ plays $H$, he will play $T$
- so there's always an incentive to deviate to other alternative



### Rock Paper Scissors
Is a generalization of [Matching Pennies](Matching_Pennies) to 3 alternatives

|    |  Rock  |  Paper  |  Scissors  |   Rock       |  (0, 0)  |  (-1, 1)  |  (1, -1)  ||   Paper      |  (1, -1)  |  (0, 0)  |  (-1, 1)  ||   Scissors   |  (-1, 1)  |  (1, -1)  |  (0, 0)  |

## See also
- [Cooperation Game](Cooperation_Game)

## Sources
- [Game Theory (coursera)](Game_Theory_%28coursera%29)
- [Decision Engineering (ULB)](Decision_Engineering_%28ULB%29)
