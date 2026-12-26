---
layout: default
permalink: /Prisoner's_Dilemma
tags:
- game-theory
title: Prisoner's Dilemma
---
## Prisoner's Dilemma
This is a game of [Game Theory](Game_Theory)

The set up:
- There are two players $p_1$ and $p_2$
- both have committed a crime 
- they are caught by the police and kept in separate rooms - so they cannot communicate with each other
- they have two options: cooperate with the police and confess ($C$), or don't cooperate ($N$)
- for not cooperating: 1 year in prison
- for cooperating: the other goes to jail on 10 years and you are set free 
- but if both cooperate, each gets 5 years in prison

This can be depicted by a [matrix](Matrix): 

|  | $N$ | $C$ | $N$ | (-1, -1) | (-10, 0) |
|---|---|---|---|---|---|
| $C$ | (0, -10) | (-5, -5) |  |  |  |

Change the payoffs in this matrix and see how the solution changes:

<div class="payoff-explorer" data-payoff-explorer data-config='{"title":"Prisoner\u2019s Dilemma","rowPlayer":"Prisoner 1","colPlayer":"Prisoner 2","rowStrategies":["N","C"],"colStrategies":["N","C"],"cells":[[-1,-1],[-10,0],[0,-10],[-5,-5]]}'>
<table>
<tr><th></th><th>N</th><th>C</th></tr>
<tr><th>N</th><td>(-1, -1)</td><td>(-10, 0)</td></tr>
<tr><th>C</th><td>(0, -10)</td><td>(-5, -5)</td></tr>
</table>
<p>Enable JavaScript to change the payoffs and compute the best responses, dominated strategies and Nash equilibria.</p>
</div>
<script src="/assets/js/payoff-matrix-explorer.js" defer></script>
The best strategy - the [Nash Equilibria](Nash_Equilibrium) is:
- for $p_2$: $C$ is always better: (0 > -5)
- for $p_1$: the same 
- so both choose to play $(C, C)$ - the strictly dominating strategy
- but this strategy clearly is not better than $(N, N)$ - but the [Dominance](Dominance) principle misses it
- which is why it's called a Game Theory paradox 


## Variations
### TCP blackoff
Set up
- when TCP correctly implemented, it has "backoff mechanism"
- if data flow causes congestion, sender reduces speed, until a jam subsides
- defective implementation doesn't backoff

There are two strategies
- $C$ to use correct implementation
- $D$ to use defective one
- if both players use $C$, delay is 1
- if $p_1$ uses $D$, and $p_2$ uses $C$, then $p_1$ has no delays, but $p_2$ has 4ms of delays
- both players want to minimize the delay time

|  | $C$ | $D$ | $C$ | (-1, -1) | (0, -4) |
|---|---|---|---|---|---|
| $D$ | (-4, 0) | (-3, -3) |  |  |  |

For both players the dominating strategy is $D$


### Tickets Price
- Suppose we have two airline companies $P_1$ and $P_2$
- They are both thinking about about opening a new destination 
- Both consider two options: either make tickets cheap or make them expensive 
- Clearly if $p_1$ decides to sell cheap tickets while $p_2$ - to sell expensive tickets, everybody will buy from $p_1$

So we can depict it with the following pay-off matrix
- a cell represents consequences of the decision that both players take

| $p_2 \to$ <br/> $p_1 \downarrow$ | 200 | 500 | 200 | (50, 100) | (-100, 200) |
|---|---|---|---|---|---|
| 500 | (150, -200) | (-10, -10) |  |  |  |

We see that:
- if both agree on cheap tickets - both will have profits
- if $p_2$ sells expensive tickets and $p_1$ cheap ones, all go to $p_1$ and $p_2$ will have losses
- the same with $p_1$ and $p_1$
- if both decide on expensive tickets - nobody will buy them and they both will experience losses


The profile (500, 500) is the Nash Equilibria




## See also
- [Nash Equilibrium](Nash_Equilibrium)
- [Dominance](Dominance)
- [Game Theory](Game_Theory)
- [Cooperation Game](Cooperation_Game)
- [Repeated Game](Repeated_Game)

## Sources
- [Decision Engineering (ULB)](Decision_Engineering_%28ULB%29)
- [Game Theory (coursera)](Game_Theory_%28coursera%29)
