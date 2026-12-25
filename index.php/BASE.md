---
layout: default
permalink: /BASE
tags:
- databases
- distributed-systems
- nosql
title: BASE
---
## BASE
- Basically Available
- Soft state 
- [Eventually Consistent](Eventual_Consistency)


## How it works
BASE: strict [ACID](ACID) consistency given up for availability + partition tolerance ([CAP Theorem](CAP_Theorem))
- soft state: copies of one item may differ for a while
- eventually consistent: updates stop => copies converge

## Properties / guarantees
- Guarantees: availability while nodes are reachable; convergence
- Not guaranteed: read returns the latest write

## Trade-offs
Application tolerates stale / conflicting values + resolves conflicts; in return no coordination of every write


## Sources
- [Introduction to Data Science (coursera)](Introduction_to_Data_Science_%28coursera%29)

## See also
- [ACID](ACID)
