---
layout: default
permalink: /Breadth-First_Search
tags:
- algorithms
- graphs
title: Breadth-First Search
---
## Breadth-First Search
A [Graph Search](Graph_Search) algorithm:
- explores [Graphs](Graphs) in "layers"
- uses FIFO (i.e. a queue)

## Basic Algorithm
BFS(graph $G$, start vertex $s$):
- [all nodes are initially unexplored]
- mark $s$ as explored
- $Q$ = queue, initialized with $s$
- while $Q$ is not empty
  - remove $v$ from $Q$
  - for each edge $(v, w)$
    - if $w$ unexplored
    - mark $w$ as explored
    - add $w$ to $Q$

running time $O(m + n)$

## Applications
### Shortest Path
Goal: compute $\text{dist}(v)$ - the fewest number of edges on the path from $s$ to $v$ (in unweighted graph)

Extra code:
- in initialization:
  - $\text{dist}(v)$:
    - $0$ if $v = s$
    - $\infty$ if $v \ne s$
- when considering edge(v, w):
  - if $w$ unexplored
  - set $\text{dist}(w) = \text{dist}(v) + 1$


### Connected Components
Goal: compute all connected components of an undirected graph.

why?
- is network connected?
- graph visualization
- clustering (quick and dirty)

ConnectedComponents(graph $G$):
- for $i$ = 1 to $n$
- if $i$ not exploted
  - BFS($G$, $i$)

Running time also $O(n + m)$

## Worked example
graph: 1-2, 1-3, 2-4, 3-4. start at 1.

| step | out of queue | new vertices | dist | queue after |
|---|---|---|---|---|
| 0 | - | 1 | 0 | [1] |
| 1 | 1 | 2, 3 | 1, 1 | [2, 3] |
| 2 | 2 | 4 | 2 | [3, 4] |
| 3 | 3 | none (1, 4 seen) | - | [4] |
| 4 | 4 | none | - | [] |

distances from 1: 0, 1, 1, 2. vertex 4 sits in layer 2

## Variants
- multi-source BFS: several start vertices in the queue at distance 0. result: distance to the nearest start vertex (e.g. closest facility for every location)
- bidirectional BFS: search from the start and from the target at the same time (backward search on reversed edges). for shortest paths between two given vertices, explores fewer vertices when both frontiers stay small
- 0-1 BFS: every edge weight is 0 or 1. a deque replaces the queue: weight 0 neighbors to the front, weight 1 to the back

## See also
- [Graphs](Graphs)
- Graph Search and [Depth-First Search](Depth-First_Search)
- [Dijkstra's Shortest Path](Dijkstra's_Shortest_Path)


## Sources
- [Algorithms Design and Analysis Part 1 (coursera)](Algorithms_Design_and_Analysis_Part_1_%28coursera%29)
