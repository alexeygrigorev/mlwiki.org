---
layout: default
permalink: /DBSCAN
tags:
- cluster-analysis
title: DBSCAN
---
<!-- stub -->

## DBSCAN
It's a density-based clustering algorithm


Density associated with a point is obtained by counting the number of points in a region of specified radius $\epsilon$ around each point 
- points with density $\geqslant \text{min_pts}$ are considered as "core points"
- noise and non-core points are discarded 
- clusters are formed around the core points 
- if two core points are within a radius $\epsilon$, then they belong to the same cluster



Disadvantages
- can find clusters of different shapes, but can't find clusters of different densities


## Worked example
1D points: 1, 2, 3, 10, 11, 20; $\epsilon = 1.5$, $\text{min\_pts} = 2$ (the point itself counts)

- 2: neighbors 1, 2, 3 - core
- 1, 3: 2 neighbors each - core
- 10, 11: each other - core
- 20: only itself - noise

clusters $\{1, 2, 3\}$, $\{10, 11\}$; noise: 20

## Applications
- spatial / geographic data
- noise points -> candidates for [Anomaly Detection](Anomaly_Detection)
- clusters of irregular shape

## See also
- [Cluster Analysis](Cluster_Analysis)
- [Hierarchical Clustering](Hierarchical_Clustering)
- [Anomaly Detection](Anomaly_Detection)

## Extensions
### [SNN Clustering](SNN_Clustering)
- an extension of DBSCAN that words better for high-dimensional data
- also can find clusters of different density


## Try it

- the algorithm above, on two moons + noise
- filled: core points, ringed: border points, grey: noise

{% include model-playground.html mode="dbscan" title="DBSCAN" %}

## References
- Ester, Martin, et al. "A density-based algorithm for discovering clusters in large spatial [databases](Database) with noise." 1996. [link](http://www.aaai.org/Papers/KDD/1996/KDD96-037)

## Sources
- Ertöz, Levent, Michael Steinbach, and Vipin Kumar. "Finding clusters of different sizes, shapes, and densities in noisy, high dimensional data." 2003. [link](http://static.msi.umn.edu/rreports/2003/73.pdf)
