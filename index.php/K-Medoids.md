---
layout: default
permalink: /K-Medoids
tags:
- cluster-analysis
title: K-Medoids
---
## K-Medoids
K-Medoids is a variation of [K-Means](K-Means) clustering algorithm 


Algorithm:
- use a set of points from the original data set as anchors ("medoids")
- then build clusters around them 
- each item is assigned to its closest representation from the data set 
- iterative approach 


Objective 
- $J$: average similarity of each item to its centroid


Disadvantages 
- require many iterations to converge
- so it's slow: it's slow to compute $J$
- doesn't always work well for sparse data
  - e.g. for text, not many docs have lots of terms in common
  - so similarities between such pairs are small and noisy
  - a single medoid may not contain all needed information to build a cluster around it



## Worked example
points 1, 2, 3, 10, 11, 12; $k = 2$; medoids 2, 11

- $\vert1-2\vert+\vert2-2\vert+\vert3-2\vert = 2$
- $\vert10-11\vert+\vert11-11\vert+\vert12-11\vert = 2$
- $J = 4$

## See also
- [K-Means](K-Means)
- [Cluster Analysis](Cluster_Analysis)

## Sources
- http://en.wikipedia.org/wiki/K-medoids
- Aggarwal, Charu C., and ChengXiang Zhai. "A survey of text clustering algorithms." Mining Text Data. Springer US, 2012. [link](http://ir.nmu.org.ua/bitstream/handle/123456789/144935/d1784ebed3eab2708026b202b2b65309.pdf?sequence=1#page=90)
