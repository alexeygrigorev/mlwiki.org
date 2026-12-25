---
layout: default
permalink: /Hash_Function
tags:
- algorithms
title: Hash Function
---
## Hash Function
Performance of [Hash Tables](Hash_Tables) depends on how good a hash functions is

In chaining implementation
- insert/delete could be anywhere from $\cfrac{m}{n}$ to $m$ for $m$ objects
- $\cfrac{m}{n}$ - equally distributed
- $m$ - all in the same bucket

That means that performance depends on the choice of hash function

### Good Hash Function
So a good hash function should
- spread data out evenly
- be easy to store
- be fast to evaluate


### Bad Hash Function
Example of bad function
- given: memory locations for objects
- $h(x) = x \mod 1000$
- all odd buckets will be empty
 |Pathological data [sets](Sets)
- even a super-clever hash function does not guarantee even [distribution](Distributions)
- for every hash function there exists a pathological data set


## Collisions
A *collision* is
- distinct $x, y \in U$
- such that $h(x) = h(y)$

Well-known issue: Birthday paradox


## Complexity
$h(x)$: time ~ size of $x$. fixed-size key: $O(1)$

chaining, $m$ objects / $n$ buckets, $\alpha = m/n$:
- lookup scans the chain of 1 bucket
- average chain: $\alpha$. worst chain: $m$ (all in one bucket)
- average lookup $O(1 + \alpha)$, worst $O(m)$

## See also
- Hash Tables

## Sources
- [Algorithms Design and Analysis Part 1 (coursera)](Algorithms_Design_and_Analysis_Part_1_%28coursera%29)
