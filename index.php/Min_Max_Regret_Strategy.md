---
layout: default
permalink: /Min_Max_Regret_Strategy
tags:
- decision-under-uncertainty
- game-theory
title: Min Max Regret Strategy
last_updated: 2026-09-23
---
## Min Max Regret Strategy
How to choose an alternative? 
- in [Game Theory](Game_Theory)
- in [Decision Under Uncertainty](Decision_Under_Uncertainty)

This principle is also called the Savage's Opportunity Loss principle. 


Idea:
- instead of calculating the maximal gain (like in [Max Max Strategy](Max_Max_Strategy)) or maximal loss ([Max Min Strategy](Max_Min_Strategy)) we calculate the regret
- use this measure to decide which option to choose
- we don't want to experience a lot of regret, so we will minimize the maximal regret we have 
- so it's similar to  Max Min Strategy, but instead of utility we use regret


Regret
  - *regret* is a measure that shows how we regret choosing some alternative $a$ to another alternative $a^*$ after $e \in E$ happens
- imagine that $e$ happens and the best alternative in this case is $a^*$
- but we chose $a$
- so our regret is $c(e, a^*) - c(e, a)$
- it we chose $a^*$ then our regret is 0


So define regret as 
  $R(a, c) = max_{b \in A} \big[ c(b, e) - c(a, e) \big]$


We choose such $a \in A$ that:
- $\min_{a \in A} \max_{e \in E} R(a, e)$


Remarks
- it must be meaningful to make differences for calculating regret
- so the scale should be numerical, not ordinal 


### Example
Suppose we have the following [matrix](Matrix):

|   $c$  |  $e_1$  |  $e_2$  |  $e_3$  |   $a_1$   |  40  |  70  |  -20 ||   $a_2$   |  -10  |  40  |  100 ||   $a_3$   |  20  |  40  |  -5 |

- if $e_1$ happens, the regret of choosing $a_1$ is 0 
  - $a_1$ is the best for $e_1$
- if $e_1$ happens, the regret of choosing $a_2$ is 50
  - 40-(-10) = 50 
  - the best value for $e_1$ is the value for $a_1$, which is 40

So this way we compute a regret matrix:

|   $R$  |  $e_1$  |  $e_2$  |  $e_3$  |  max   |   $a_1$   |  0  |  0  |  120  |  120 ||   $a_2$   |  50  |  30  |  0  |  <font color="blue">50</font> ||   $a_3$   |  20  |  30  |  105  |  105 |

In this case the alternative $a_2$ minimizes the maximal possible regret, so we choose it 



{% include decision-table-explorer.html title="Decision Table Explorer" config='{"rows":["a1","a2","a3"],"cols":["e1","e2","e3"],"cells":[[40,70,-20],[-10,40,100],[20,40,-5]],"focus":"regret"}' %}

## Manipulation
This method does not satisfy the principle of [Independence to Third Alternatives](Independence_to_Third_Alternatives) from the [Voting Theory](Voting_Theory)
- adding or removing alternatives may alter the choice in unpredicted ways

Example 

|  |     |   $c$  |  $e_1$  |  $e_2$ |      |  $a_1$ |   | 8  |  0 |      |   $a_2$ |   | 2  |  4 |  |  |     |   $R$  |  $e_1$  |  $e_2$  |  max |      |  $a_1$ |   | 0  |  4  |  <font color="blue">4</font> |      |   $a_2$ |   | 6  |  0  |  6 |  
Now $a_1$ wins - so we choose it


But what if we add a third alternative?

|  |     |   $c$  |  $e_1$  |  $e_2$ |      |  $a_1$ |   | 8  |  0 |      |   $a_2$ |   | 2  |  4 |      |   $a_3$ |   | 1  |  7 |  |  |     |   $R$  |  $e_1$  |  $e_2$  |  max |      |  $a_1$ |   | 0  |  7  |  7 |      |   $a_2$ |   | 6  |  3  |  <font color="blue">6</font> |      |   $a_3$ |   | 7  |  0  |  7 |  
But now $a_2$ wins
 |
## Expected Opportunity Lost
Similar idea:
- we calculate the [expected value](Expected_Value) on the regret table


## Variants
Other criteria for [Decision Under Uncertainty](Decision_Under_Uncertainty), same decision table:

- [Max Min Strategy](Max_Min_Strategy) - extreme pessimism
- [Max Max Strategy](Max_Max_Strategy) - extreme optimism
- [Hurwitz's Index](Hurwitz's_Index) - between the extreme pessimism and the extreme optimism
- [Laplace Rule](Laplace_Rule) - the principle of insufficient reasoning

## See also

- [Max Min Strategy](Max_Min_Strategy)
- [Max Max Strategy](Max_Max_Strategy)
- [Decision Under Uncertainty](Decision_Under_Uncertainty)
- [Laplace Rule](Laplace_Rule)

## Sources
- [Decision Engineering (ULB)](Decision_Engineering_%28ULB%29)
<div class="mlwiki-newsletter">
  <h2>DataTalks.Club Weekly</h2>
  <p>This page covers one concept. Our courses and events go deeper into it. Every Monday we send the week's free ML and AI courses, live workshops, new articles and podcast episodes to 155,000+ subscribers. Subscribe here, unsubscribe at any time.</p>
  <form class="mlwiki-newsletter-form" data-mlwiki-newsletter-form method="post" action="https://relay.datatalks.club/api/public/lists/dtc-newsletter/subscribe">
    <input type="email" name="email" required placeholder="you@example.com" autocomplete="email" aria-label="Email">
    <input type="text" name="company" tabindex="-1" autocomplete="off" class="mlwiki-newsletter-hp" aria-hidden="true">
    <button type="submit">Subscribe</button>
  </form>
  <p class="mlwiki-newsletter-status" data-mlwiki-newsletter-status role="status" hidden></p>
</div>
<script src="{{ '/assets/js/newsletter-signup.js' | relative_url }}" defer></script>
