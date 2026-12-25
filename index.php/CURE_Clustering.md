---
layout: default
permalink: /CURE_Clustering
tags:
- cluster-analysis
title: CURE Clustering
---
<!-- stub -->

## CURE Algorithm for Clustering
Use a set of representative points to find non-global clusters 
- these points capture the geometry and shape of clusters 

<!-- TODO: see Scalable Data Analytics and Data Mining AIM3 (TUB) lectures -->

Choose points
- 2 farthest away points
- 3 and so on - furthest away from previous ones
- this procedure guarantees that the points are well distributed 

Then shrink the points towards the centroids by factor of $\alpha$ 


CURE eliminates outliers by discarding small slowly growing clusters 
- but it has a notion of center - not all shapes has natural center


## Training and parameters
- $c$: number of representative points per cluster
- $\alpha$: shrinking factor (see above)
- input is usually a random sample; for large data: partition the sample, cluster each partition, merge in a second pass

## Applications
- large databases (Guha et al., see References)
- spatial data, clusters of non-spherical shape

## See also
- [Cluster Analysis](Cluster_Analysis)
- [Hierarchical Clustering](Hierarchical_Clustering)
- [DBSCAN](DBSCAN)

== References == 
- Guha, Sudipto, Rajeev Rastogi, and Kyuseok Shim. "Cure: an efficient clustering algorithm for large databases." (2001) [link](http://www.cs.sfu.ca/CourseCentral/459/han/papers/guha98.pdf)

## Sources
- Ertöz, Levent, Michael Steinbach, and Vipin Kumar. "Finding clusters of different sizes, shapes, and densities in noisy, high dimensional data." 2003. [link](http://static.msi.umn.edu/rreports/2003/73.pdf)
- http://en.wikipedia.org/wiki/CURE_data_clustering_algorithm
