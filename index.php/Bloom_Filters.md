---
layout: default
permalink: /Bloom_Filters
tags:
- algorithms
- data-structures
title: Bloom Filters
---
## Bloom filters
Goal: fast inserts and lookups

Compared to [Hash Tables](Hash_Tables)
- pros
  - more space efficient
- cons
  - can't store associated object
  - no deletions
  - small false positive probability


## Applications
- early spell-checkers (original)
- list of forbidden passwords
- network routers
  - limited memory
  - need to be super-fast


## Implementation
Inside contains 
- array of $n$ bits
  - $\frac{n}  - in data set $S$
- $h$ - hash function $h_1..h_k$
  - $k$ - a small constant


## Operations
Insert($x$):
- for $i = 1..k$
- set $A[h_i(x)] = 1$

Lookup($x$)
- True if $A[h_i(x)] = 1$ for every $i = 1..k$


## False positives
if $x$ was inserted
- no false negatives - guaranteed to succeed

if $x$ wasn't inserted, false positives if
- all $k$ $h_i(x)$ are already set to 1 by other insertions


put in n, m and k. the probability of a false positive comes out, and the k that makes it smallest.

{% include algorithm-explorer.html mode="bloom" %}

## Worked example
array of 8 bits, all 0 at the start. two hash functions:
- $h_1(x) = x \bmod 8$
- $h_2(x) = (x \text{ div } 8) \bmod 8$

insert 13:
- $h_1(13) = 5$, $h_2(13) = 1$
- set bits 1 and 5

insert 26:
- $h_1(26) = 2$, $h_2(26) = 3$
- set bits 2 and 3

set bits now: {1, 2, 3, 5}

lookup 13: bits 5 and 1 are set -> reported present. correct, it was inserted

lookup 29:
- $h_1(29) = 5$, $h_2(29) = 3$
- both bits are set -> reported present
- but 29 was never inserted: bit 5 was set by 13, bit 3 by 26
- this is a false positive

## Complexity
$m$ - number of bits, $k$ - number of hash functions, $n$ - number of inserted elements

insert: $k$ hash values, set $k$ bits: $O(k)$
lookup: $k$ hash values, read $k$ bits: $O(k)$
space: $m$ bits in total, does not depend on the size of the elements

false positives:
- after $n$ insertions, probability that a given bit is still 0 is about $(1 - 1/m)^{kn}$
- so false positive probability is about $(1 - e^{-kn/m})^k$
- grows with $n$, falls with $m$

## See also
- [Hash Tables](Hash_Tables)

## Sources
- [Algorithms Design and Analysis Part 1 (coursera)](Algorithms_Design_and_Analysis_Part_1_%28coursera%29)
