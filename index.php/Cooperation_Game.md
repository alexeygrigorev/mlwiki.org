---
layout: default
permalink: /Cooperation_Game
tags:
- game-theory
title: Cooperation Game
---
## Cooperation Games
Unlike [Pure Competition Game](Pure_Competition_Game)s where players have opposite interests, here players have the same interests 
- $\forall a \in A, \forall i, j: u_i(a) = u_j(a)$


## Coordination Game
Which side of the road you drive on?
- suppose two players meet at a passage 
- they want to get through 
- both need to choose either to go left or right
- win-win situation only when they both pick the same side 
- otherwise both lose 

|  | Left | Right | Left | (1, 1) | (0, 0) |
|---|---|---|---|---|---|
| Right | (0, 0) | (1, 1) |  |  |  |

Change the payoffs in this matrix and see when the two equilibria survive:

<div class="payoff-explorer" data-payoff-explorer data-config='{"title":"Coordination Game","rowPlayer":"Player 1","colPlayer":"Player 2","rowStrategies":["Left","Right"],"colStrategies":["Left","Right"],"cells":[[1,1],[0,0],[0,0],[1,1]]}'>
<table>
<tr><th></th><th>Left</th><th>Right</th></tr>
<tr><th>Left</th><td>(1, 1)</td><td>(0, 0)</td></tr>
<tr><th>Right</th><td>(0, 0)</td><td>(1, 1)</td></tr>
</table>
<p>Enable JavaScript to change the payoffs and compute the best responses, dominated strategies and Nash equilibria.</p>
</div>
<script src="/assets/js/payoff-matrix-explorer.js" defer></script>

## Battle of the Sexes
This is not only a cooperation game, but also a Pure Competition Game

Description:
- 2 players - a husband and a wife
- 2 options - ballet and football
- they want to go together
- but Husband prefers to go to football, and wife wants to see the ballet

| wife $\to$ <br> husband $\downarrow$ | $B$ | $F$ | $B$ | <font color="blue">(2, 1)</font> | <font color="grey">(0, 0)</font> |
|---|---|---|---|---|---|
| $F$ | <font color="grey">(0, 0)</font> | <font color="blue">(1, 2)</font> |  |  |  |

Change the payoffs and see how the two equilibria and the mixed equilibrium move:

<div class="payoff-explorer" data-payoff-explorer data-config='{"title":"Battle of the Sexes","rowPlayer":"Husband","colPlayer":"Wife","rowStrategies":["B","F"],"colStrategies":["B","F"],"cells":[[2,1],[0,0],[0,0],[1,2]]}'>
<table>
<tr><th></th><th>B</th><th>F</th></tr>
<tr><th>B</th><td>(2, 1)</td><td>(0, 0)</td></tr>
<tr><th>F</th><td>(0, 0)</td><td>(1, 2)</td></tr>
</table>
<p>Enable JavaScript to change the payoffs and compute the best responses, dominated strategies and Nash equilibria.</p>
</div>
<script src="/assets/js/payoff-matrix-explorer.js" defer></script>
There are two [Nash Equilibria](Nash_Equilibrium):
- $(B, B)$ and $(F, F)$
- in both these cases nobody wants to deviate as they would get worse payoff
- consider $(B, F)$ - in this case both want to deviate 



## See also
- [Prisoner's Dilemma](Prisoner's_Dilemma)
- [Nash Equilibrium](Nash_Equilibrium)
- [Coalitional Game](Coalitional_Game)

## Sources
- [Game Theory (coursera)](Game_Theory_%28coursera%29)
