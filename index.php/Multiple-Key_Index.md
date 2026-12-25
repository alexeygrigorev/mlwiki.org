---
layout: default
permalink: /Multiple-Key_Index
tags:
- database-indexes
- database-systems-architecture
title: Multiple-Key Index
---
## Multiple-Key Index
This is a very simple conventional [Multi-Dimensional](Multi-Dimensional_Indexes) [Index Structure](Indexing_%28databases%29)


### Idea
The main idea is a nested index:
- the index on indexes
- index could be anything: [B-Tree](B-Tree) or Hash-Based one-dimensional index

<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/mult-key-ind-ex1.png" alt="Image">
- in this case we have a [tree](Tree) 
- nodes at each level of this tree are also indexes 
- so for this example we have an index on the first attribute that points to an index on 2nd attribute


### Example
<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/mult-key-ind-ex2.png" alt="Image">


## Types of Queries
- partial match queries 
  - easy if first attribute is specified
  - otherwise must look through every subindex
- range queries 
  - easy - provided individual indexes support range queries 


## Complexity
$n$ - records

first attribute given: first-level index -> subindex. tree indexes: $O(\log n)$ per level + matching records

partial match, first attribute not given: every subindex must be searched. scan of the first level + 1 search per entry

range: cheap if the ranged attribute is first. otherwise search every subindex on the path

## See also
- [Multi-Dimensional Indexes](Multi-Dimensional_Indexes)
- [Secondary Index](Secondary_Index)
- [B-Tree](B-Tree)

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
- [Database](Database) Systems: The Complete Book (2nd edition) by H. Garcia-Molina, J. D. Ullman, and J. Widom
