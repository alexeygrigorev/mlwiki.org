---
layout: default
permalink: /Negative_Binomial_Distribution
tags:
- distributions
- probability
title: Negative Binomial Distribution
---

## Negative Binomial Distribution
The negative binomial distribution is a Discrete [Distribution](Distribution) of [Random Variable](Random_Variable)s
- [Geometric Distribution](Geometric_Distribution): [probability](Probability) of observing first success on $n$th trial 
- NBD: probability of observing $k$th success on $n$th trial 
- so NBD is a generic case of Geometric Distribution


A [distribution](Distributions) is NBD if:
- trials are independent 
- each trial is a Bernoulli Trial - i.e. has only two outcomes - success and failure
- $p$ is the same for all the trials
- the last trial must be success 


NBD:
- $k$ - number of successes, $n$ - total number of trials
- $p$ - probability of success, $q = 1 - p$ - probability of failure
- pmf: $Pr(X = x) = C^{k-1}_{n-1} q^{n-k} p^{k}$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(x) = P(X \leqslant x) = \sum_{n=k}^{x} C_{n - 1}^{k - 1} \, q^{n-k} p^{k}$ - the sum of the pmf over all trial counts $n$ up to $x$
- like the pmf, it has no shorter closed form and is computed from this sum

{% include distribution-calculator.html type="negativeBinomial" title="Negative Binomial Distribution Calculator" defaults='{"r":4,"p":0.5,"x":6}' %}

## Example
### Example 1
A footballer can go home only after he scores 4th goal 
- $p$ - probability of success 

Suppose he made 6 attempts 
- what's the probability that he scored 4 goals, and <u>the last trial led to success</u>?

Let's write down all possible sequences when the 4th kick is on the 6th attempt:

```python
from itertools import permutations
p = set([x for x in permutations('SSSSFF')])
[x for x in p if x[-1] == 'S']
```

|   1   |  F  |  S  |  S  |  F  |  S  |  S ||   2   |  S  |  S  |  F  |  S  |  F  |  S ||   3   |  S  |  F  |  F  |  S  |  S  |  S ||   4   |  F  |  F  |  S  |  S  |  S  |  S ||   5   |  F  |  S  |  F  |  S  |  S  |  S ||   6   |  S  |  F  |  S  |  S  |  F  |  S ||   7   |  S  |  F  |  S  |  F  |  S  |  S ||   8   |  S  |  S  |  F  |  F  |  S  |  S ||   9   |  S  |  S  |  S  |  F  |  F  |  S ||   10   |  F  |  S  |  S  |  S  |  F  |  S |

There are 10 sequences that lead to this outcome 
- note that Success is always last
 |Let's calculate the probability of going home after 6 kicks (having 6th kick successful)
- so $P(\text{go home}) = \sum_{i=1}^{10} P(\text{seq}_i)$
- each sequence has the same probability of occurring:
  - $P(\text{seq}_i) = P(\text{seq}) = q^{n-k} p^{k}$
  - this is the probability of observing $n-k$ failures and $k$ successes
- there are ${n - 1 \choose k - 1}$  ways to pick these elements ($C_{n - 1}^{k - 1}$)

## Relations
- the [Geometric Distribution](Geometric_Distribution) is its special case with $k = 1$: the first success instead of the $k$-th
- it is the distribution of the sum of $k$ independent [Geometric Distribution](Geometric_Distribution) variables with the same $p$
- the [Binomial Distribution](Binomial_Distribution) answers the inverse question: a fixed number of trials with a random number of successes, instead of a fixed number of successes in a random number of trials

## Moments
$X$ = number of trials needed to get $k$ successes, $p$ = success probability, $q = 1 - p$:
- $\mathbb{E}[X] = \cfrac{k}{p}$
- $\text{Var}(X) = \cfrac{k \cdot q}{p^2}$
- e.g. $k = 4, p = 0.5$: $\mathbb{E}[X] = 4 / 0.5 = 8$ trials, $\text{Var}(X) = 4 \cdot 0.5 / 0.25 = 8$

## Sources
- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)
- https://en.wikipedia.org/wiki/Negative_binomial_distribution
