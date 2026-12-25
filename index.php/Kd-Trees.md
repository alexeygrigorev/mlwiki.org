---
layout: default
permalink: /Kd-Trees
tags:
- data-structures
- database-indexes
- database-systems-architecture
title: Kd-Trees
---
## $kd$-Trees
- it's a generalization of [binary search trees](Binary_Search_Trees) to multidimensional data
- Main Memory structure (not [Secondary Storage](Secondary_Storage)|  ) 

## Classical $kd$-Tree
<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/kd-tree-ex.png" alt="Image">
- *split attributes* at different levels are different
  - in the example: first split by $Y$, then by $X$, then by $Y$...
- interior nodes of the [tree](Tree) contain
  - attribute on which we divided the space
  - a dividing value
  - left and right pointers (only 2|  )
- leaves are blocks with records

## Operations
### Lookup
- similar to binary search trees
- but need to use only attribute specified in a interior node of the tree

### Insertion
- look up the block 
- if there's room - put it there
- not - split into 2
  - we divide by the most appropriate attribute
- and create a new interior node that points to the split halves


## Queries
Good for See [Multi-Dimensional Indexes#Typical Queries](Multi-Dimensional_Indexes#typical-queries)
- Point Queries (just lookup)
- Partial Match
  - suppose we specified only $Y$
  - then if it's not $Y$ follow both left and right pointers 
  - if it's $Y$ then use the dividing value in the node to decide whether to go left or right

Reasonable Support
- Nearest-Neighbor 


## Adaptation to [Secondary Storage](Secondary_Storage)
The described algorithm is for Main Memory, not for disk

2 ways to adapt
- Multi-Way Branches
  - like in [B-Tree](B-Tree): $n$ keys, $n + 1$ pointers
  - hard to merge to keep it balanced
- Several Nodes Per Block
  - Keep 2 children per block as described
  - but store several nodes per one block 
  - to minimize I/O it's better to put in the same block records that are likely to be accessed together 
  - For example, a node and it's descendants


## Complexity
$n$ - number of points

point lookup / insert:
- one path from the root to a leaf
- balanced tree: $O(\log n)$ node visits
- bad insertion order -> tree degenerates: $O(n)$

range query:
- visit every node whose region overlaps the range + one visit per reported point
- worst case $O(n)$

nearest neighbor:
- descend to the leaf with the query point, backtrack into subtrees that can still hold a closer point
- average on low-dimensional data: $O(\log n)$, worst case $O(n)$

## Variants
- octree: 3-dimensional relative of the quad tree, 8 children per internal node, one per octant
- ball tree: a node stores a hypersphere with its points instead of an axis-aligned region. works better in higher dimensions
- [Metric Trees](Metric_Trees): split by distance to two pivots, no coordinate axes

## See also
- Binary Search Trees
- [Quad Trees](Quad_Trees)
- [R-Tree](R-Tree)
- Multi-Dimensional Indexes

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
- [Database](Database) Systems: The Complete Book (2nd edition) by H. Garcia-Molina, J. D. Ullman, and J. Widom
