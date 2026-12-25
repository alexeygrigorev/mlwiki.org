---
layout: default
permalink: /Canopy_Clustering
tags:
- cluster-analysis
title: Canopy Clustering
---
<!-- stub -->
<!-- TODO: see Scalable Data Analytics and Data Mining AIM3 (TUB) lectures -->

## Canopy Clustering

repeat
- sample a point
- form a group around this point 
  - other points that are within some similarity threshold
- remove closest points 


result
- set of (potentially overlapping) groups
- they are much smaller than the original dataset 


canopies reduce the computation time:
- for [Cluster Analysis](Cluster_Analysis)
- in general, for [KNN](KNN) queries


## Training and parameters
two thresholds, $T_1 > T_2$:

- $T_1$ (loose): a point within $T_1$ of the canopy center joins the canopy
- $T_2$ (tight): a point within $T_2$ is removed from the pool - it cannot join or start other canopies
- points between $T_2$ and $T_1$ stay in the pool

the canopy distance has to be cheap: canopies pay off only if it is much cheaper than the real clustering distance

## Advantages and limitations
advantages:

- one pass over the data, result is much smaller than the input
- canopies overlap: no hard assignment at this stage

limitations:

- result depends on the order of points and on $T_1$, $T_2$
- canopies are not clusters: a clustering algorithm still has to run inside each canopy

## See also
- [Cluster Analysis](Cluster_Analysis)
- [K-Means](K-Means)
- [KNN](KNN)

## Links
- http://en.wikipedia.org/wiki/Canopy_clustering_algorithm
- http://www.kamalnigam.com/papers/canopy-kdd00.pdf
