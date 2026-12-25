---
layout: default
permalink: /R-Tree
tags:
- data-structures
- database-indexes
- database-systems-architecture
title: R-Tree
---
## R-Tree
This is [Tree-Based](Binary_Search_Trees) [Multi-Dimensional](Multi-Dimensional_Indexes) [Index Structure](Indexing_%28databases%29) 
- Generalization of a [B-Tree](B-Tree) to multidimensional space
- Indexes *regions* 


### B-Tree
In a B-Tree we can view a node as a line (1-dimensional space)
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/rtree-1dim-btree.png" alt="Image">
- and it divides a line into *segments*

### R-Tree
Same, but for 2D and more
- we divide data into data *regions*
- interior nodes of an R-Tree correspond to interior region
  - not data region as in B-Tree, but just a region
- A region can be of any shape, but usually it's a rectangle or other simple shape
- A node has subregions - its children
  - subregions are allowed to overlap
  - but it's usually better to keep the overlap small


## Example
Suppose we have a region
- it fits in one block
  - <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/rtree-ex1.png" alt="Image">
- but we insert an new object - and it no longer fits
  - need to split the block into two regions
  - <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/rtree-ex2.png" alt="Image">
  - note that (a) the blocks overlap and (b) how we represent these blocks in out [database](Database)
- when we insert next time, a new object can be added to an existent block
  - <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/rtree-ex3.png" alt="Image">
  - note that we have to adjust regions boundaries to include the new object


## Operations
### Lookup
specify a point $P$ and ask what regions $P$ lies in (*where-am-I* query)
- start with the root
- find which children correspond to interior regions that contain $P$
- if there are no such regions - we're done ($P$ doesn't belong to any region)
- if there are more than 1 region - apply recursively to each
- when we reach the leaf regions - we find the actual data regions

### Insert
- start at root and try to find a region where $R$ fits
- if found: go inside and repeat
- if not: need to expand an existing region
  - we want to expand as little as possible
  - so we find the one that gives the smallest expansion
- when we reach a leaf, we insert $R$
- if there's no room - we split it
  - remember that we want regions to be as small as possible
  - so we find the split that gives us that
  - after that we insert the new subregion to the leaf's parent
  - essentially the same procedure as for B-Tree


## Summary
Good for:
- Where-am-I (point) queries
- Finding intersecting regions (e.g. when a user selects an area on map)
- Partial Range queries
- Range queries 
- nearest neighbor

Also
- Always balanced
- often used in practice


## Complexity
$N$ - number of rectangles, $M$ - max entries in a node

height: $O(\log_M N)$

lookup:
- follow every child whose rectangle overlaps the query region
- sibling rectangles can overlap -> worst case visits all $N$ entries
- with little overlap only a few paths are followed: close to $O(\log_M N)$ + number of results

insert:
- descend one path to a leaf: $O(\log_M N)$ node accesses
- + splits on the way back up when a node overflows

## Variants
- R+ tree: objects are clipped and can be stored in several leaves, leaf rectangles do not overlap, a point query follows one path. price: duplicated entries, harder updates
- R* tree: subtree choice by overlap and area, forced reinsertion from overflowing nodes. the variant most database systems implement
- Hilbert R-tree: objects ordered by the Hilbert value of their centers and packed like in a [B-Tree](B-Tree)

## See also
- B-Tree and Binary Search Trees
- Multi-Dimensional Indexes
- [kd-Trees](kd-Trees) and [Quad Trees](Quad_Trees)
- Spatial Databases

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
- Database Systems: The Complete Book (2nd edition) by H. Garcia-Molina, J. D. Ullman, and J. Widom
