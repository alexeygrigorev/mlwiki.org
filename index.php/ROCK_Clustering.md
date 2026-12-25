---
layout: default
permalink: /ROCK_Clustering
tags:
- cluster-analysis
title: ROCK Clustering
---

## ROCK Clustering
ROCK $\approx$ group average in [Agglomerative Clustering](Agglomerative_Clustering)


## Advantages and limitations
advantages:

- for categorical attributes: merging by links (common neighbors), not by point distances
- two points of one cluster: no common attribute values, but many common neighbors - point similarity misses this, links do not

limitations:

- thresholds needed: neighbor similarity, goodness of a merge
- links for all pairs: expensive

## Applications
- categorical data, e.g. market basket data: transactions grouped by shared items

## See also
- [Agglomerative Clustering](Agglomerative_Clustering)
- [Hierarchical Clustering](Hierarchical_Clustering)
- [Cluster Analysis](Cluster_Analysis)

## References
- Guha, Sudipto, Rajeev Rastogi, and Kyuseok Shim. "ROCK: A robust clustering algorithm for categorical attributes." 1999. [link](http://www.cacs.louisiana.edu/~jyoon/grad/adb/References/clustering/ROCK-clus99icde.pdf)


## Sources
- Ertöz, Levent, Michael Steinbach, and Vipin Kumar. "Finding clusters of different sizes, shapes, and densities in noisy, high dimensional data." 2003. [link](http://static.msi.umn.edu/rreports/2003/73.pdf)
