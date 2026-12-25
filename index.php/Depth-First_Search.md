---
layout: default
permalink: /Depth-First_Search
tags:
- algorithms
- graphs
title: Depth-First Search
---
## Depth-First Search
A [Graph Search](Graph_Search) algorithm:
- explore aggressively, backtrack only if needed
- uses FILO / recursion

## Algorithm
DFS([graph](Graph) $G$, start vertex $s$):
- mark $s$ as explored
- for every edge $(s, v)$
  - if $v$ is unexplored
  - DFS($G$, $v$)

running time $O(n + m)$

## DFS applications
- [Connected components](Breadth-First_Search#connected-components) like with Breadth-First Search
- [Topological Ordering](Topological_Ordering)
- [Strongly Connected Components](Strongly_Connected_Components)

## Worked example
undirected graph: 1-2, 1-3, 2-4, 3-4. adjacency in increasing order. DFS from 1:

- 1 -> go to 2 (first unexplored neighbor)
- 2 -> go to 4 (1 already explored)
- 4 -> go to 3 (2 already explored)
- 3: neighbors 1, 4 explored. backtrack

order: 1, 2, 4, 3. all visited -> graph is connected

## Variants
- iterative DFS: recursion replaced by an explicit stack of vertices. no recursion depth limit on deep graphs, same vertices visited
- DFS on a tree: a tree has no cycles, no vertex is reached twice, explored marks are not needed. preorder / inorder / postorder traversals are the tree forms of DFS

## See also
- [Graphs](Graphs)
- Graph Search and Breadth-First Search
- [Dijkstra's Shortest Path](Dijkstra's_Shortest_Path)


## Sources
- [Algorithms Design and Analysis Part 1 (coursera)](Algorithms_Design_and_Analysis_Part_1_%28coursera%29)
