---
layout: default
permalink: /Decision_Under_Risk
tags:
- decision-under-risk
title: Decision Under Risk
---
## Decision Under Risk
In contrast to [Decision Under Uncertainty](Decision_Under_Uncertainty) models, here we assume that we can assign probabilities to consequences 


[Decision Trees](Decision_Tree_%28Decision_Theory%29) and simple lotteries are the main tool for expressing decision taking process and associated risk 

These lotteries are compared by the decision maker and he chooses the best option:
- [Expected Values for Lotteries](Expected_Values_for_Lotteries) - limited approach
  - susceptible to paradoxes such as [Saint Petersburg Paradox](Saint_Petersburg_Paradox)
- Expected Utility Approach - more preferred 




## Worked Example

| Lottery | Outcomes | $EV$ |
|---|---|---|
| $A$ | 100 w.p. 0.3, 20 w.p. 0.7 | $0.3 \cdot 100 + 0.7 \cdot 20 = 44$ |
| $B$ | 40 for sure | 40 |
| $C$ | 200 w.p. 0.1, 0 w.p. 0.9 | $0.1 \cdot 200 = 20$ |

By expected value: $A > B > C$.

But a risk averse decision maker may take $B$ anyway:
- no uncertainty in $B$
- $A$ pays only 20 with probability 0.7


{% include lottery-calculator.html title="Lottery Calculator" config='{"lotteries":[{"name":"A","outcomes":[[0.3,100],[0.7,20]]},{"name":"B","outcomes":[[1,40]]},{"name":"C","outcomes":[[0.1,200],[0.9,0]]}]}' %}

## See also
- [Decision Under Uncertainty](Decision_Under_Uncertainty)
- [Expected Values for Lotteries](Expected_Values_for_Lotteries)
- [Expected Utility Theory](Expected_Utility_Theory)
- [Saint Petersburg Paradox](Saint_Petersburg_Paradox)

## Sources
- [Decision Engineering (ULB)](Decision_Engineering_%28ULB%29)
