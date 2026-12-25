---
layout: default
permalink: /Red-Black_Trees
tags:
- algorithms
- data-structures
title: Red-Black Trees
---

## Red-Black trees
In [Binary Search Trees](Binary_Search_Trees) the worst case running time depends on the height of a [tree](Tree). How we can make sure the tree doesn't turn into a linked list - and is kept balanced? 

Idea
- the height is maintained at $O(\log n)$
- therefore all operations are in $O(\log n)$

## Red-Black invariants
- each node is red or black
- root is black
- not 2 reds in a row
  - red node => only black children
- every path from the root to NULL-nodes passed the same amount of black nodes

## Operations
All the operations expect insert and delete are performed as usual in Binary Search Trees


## Variants
- AVL trees: stricter balance, heights of the two subtrees of a node differ by at most 1. lookups a bit faster, insert / delete need more rotations on average
- [B-Tree](B-Tree): same idea (keep a search tree balanced) generalized to many keys per node, so one node fills one disk block

## See also
- Binary Search Trees

## Sources
- [Algorithms Design and Analysis Part 1 (coursera)](Algorithms_Design_and_Analysis_Part_1_%28coursera%29)
