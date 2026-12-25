---
layout: default
permalink: /Quad_Trees
tags:
- database-indexes
- database-systems-architecture
title: Quad Trees
---
## Quad Trees
This is [Tree-Based](Binary_Search_Trees) [Multi-Dimensional](Multi-Dimensional_Indexes) [Index Structure](Indexing_%28databases%29) 

Idea:
- for $k$-dimensional space 
- each node corresponds to a $k$-dimensional cube
- for 2D it's a square region


### Building
<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/quad-tree-1.png" alt="Image">

Algorithm
- if a number of points in a cube is larger that can fit in a block
- then we create an interior node 
- and divide the cube recursively (i.e. we create 4 children for each quadrant)
- otherwise we create a leaf block

<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/quad-tree-repr.png" alt="Image">


## Operations
Lookups, Insertions and Deletions are very similar to [kd-Trees](kd-Trees)


## Complexity
$n$ - points, $h$ - depth

lookup / insert / delete: follow 1 path down, $O(h)$

depth depends on the points:
- spread out: a level quarters the area, 4 children cover 1/4 each. $h = O(\log n)$
- clustered: 100 points in one small square -> that square is split again and again, $h$ grows towards $O(n)$

range query: overlap nodes + reported points

## Variants
- octree: 3-dimensional version, 8 children per internal node, one per octant of a cube
- point quadtree: a node stores one point and splits the region at this point, like a [Binary Search Tree](Binary_Search_Trees) in two dimensions. the region quadtree above is the other main form

## See also
- Binary Search Trees
- kd-Trees
- [R-Tree](R-Tree)
- Multi-Dimensional Indexes

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
- [Database](Database) Systems: The Complete Book (2nd edition) by H. Garcia-Molina, J. D. Ullman, and J. Widom
