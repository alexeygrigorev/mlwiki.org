---
layout: default
permalink: /Laws_of_Large_Numbers
tags:
- probability
title: Laws of Large Numbers
---
## Law of Large Numbers
The general idea behind the laws of large numbers is the combined effect of a large number of identical and independent random factors.

A sequence of [random variables](Random_Variable) $X_1, X_2, ..., X_n$ satisfies the law of large numbers if

$\cfrac{X_1 + X_2 + ... + X_n}{n} - \cfrac{\mathbb{E}[X_1] + \mathbb{E}[X_2] + ... + \mathbb{E}[X_n]}{n} \rightarrow_{p} 0$ as $n \rightarrow \infty$


Types of laws of large numbers:
- [Weak Law of Large Numbers](Weak_Law_of_Large_Numbers) - the most general law of large numbers
- [Bernoulli Theorem](Bernoulli_Theorem) - the simplest law of large numbers
- [Central Limit Theorem](Central_Limit_Theorem)

## Worked Example

take a die. roll it 10 times: 2, 5, 3, 6, 1, 4, 4, 6, 3, 5
sum is 39, so the average is 3.9
the expected value for one roll is 3.5

so 3.9 is already not far. roll 1000 times and the average will be very close to 3.5, almost surely. with 10 rolls it does not have to be.

## Properties

- average -> expected value when n grows
- finite expected value needed. and independence in most versions (weak dependence is sometimes ok)
- for fixed small n it says nothing

## Applications

- casino / insurance: everything is averages over many clients
- polls, A/B tests: bigger n, average closer to the population
- monte carlo simulation is exactly this

## See Also

- [Weak Law of Large Numbers](Weak_Law_of_Large_Numbers)
- [Bernoulli Theorem](Bernoulli_Theorem)
- [Central Limit Theorem](Central_Limit_Theorem)
- [Expected Value](Expected_Value)


For a dice the true mean is 3.5: (1 + 2 + 3 + 4 + 5 + 6) / 6 = 21 / 6. After 200 draws (seed 42) the running mean in the simulator below is 3.455.

{% include sampling-simulator.html mode="lln" title="Sampling Simulator" %}

## Sources
- Gmurman V.E., [Probability](Probability) Theory and Mathematical [Statistics](Statistics) -- 9th edition. Moscow: Vyssh. shk., 2003.
- [Law of Large Numbers on exponenta.ru](http://www.exponenta.ru/educat/class/courses/tv/theme0/10.asp)
