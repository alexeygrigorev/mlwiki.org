---
layout: default
permalink: /Hierarchical_Clustering
tags:
- cluster-analysis
title: Hierarchical Clustering
---
## Hierarchical Clustering
This is a part of [Cluster Analysis](Cluster_Analysis): we want to build a hierarchy of clusters 

Two major approaches:
- [Agglomerative Clustering](Agglomerative_Clustering): This is a "bottom up" approach: each observation starts in its own cluster, and pairs of clusters are merged as one moves up the hierarchy.
- Divisive Clustering: This is a "top down" approach: all observations start in one cluster, and splits are performed recursively as one moves down the hierarchy.


## Example in Python
In scipy, `linkage` builds the hierarchy bottom up:

```python
import numpy as np
from scipy.cluster.hierarchy import linkage, fcluster

X = np.array([
    [0.0, 0.0],
    [1.0, 0.0],
    [5.0, 0.0],
    [6.0, 0.0],
    [6.0, 1.0],
])

Z = linkage(X, method='single')
np.set_printoptions(precision=2, suppress=True)
print(Z)

labels = fcluster(Z, t=2, criterion='maxclust')
print(labels)
```

Output:
```
[[0. 1. 1. 2.]
 [2. 3. 1. 2.]
 [4. 6. 1. 3.]
 [5. 7. 4. 5.]]
[1 1 2 2 2]
```

Reading Z:
- 0 and 1 merge first, distance 1
- 2 and 3 merge, distance 1
- 4 joins them, distance 1
- the rest merges at distance 4

So with 2 clusters we get {0, 1} and {2, 3, 4}


## Worked example
points 1, 3, 10, 12 (1D), single linkage

- closest pairs: (1, 3), (10, 12) - distance 2 - merge
- $d(\{1, 3\}, \{10, 12\}) = \min = \vert10 - 3\vert = 7$ - merge at 7

dendrogram: merges at height 2, 2, 7

## Training and parameters
no training. Choices:

- linkage: single / complete / average / Ward
- metric: e.g. [Euclidean Distance](Euclidean_Distance)
- cut of the dendrogram: by number of clusters, or by height

## Advantages and limitations
advantages:

- $k$ not fixed in advance: one dendrogram - every $k$
- full merge history is visible

limitations:

- merges are final: a bad merge stays
- distance matrix: $O(n^2)$ memory
- single linkage: chaining (long thin clusters)

## Applications
- taxonomies (species, documents)
- document clustering
- gene expression: clusters of genes / of samples

## See also
- [Agglomerative Clustering](Agglomerative_Clustering)
- [Cluster Analysis](Cluster_Analysis)
- [DBSCAN](DBSCAN)

## Links
- http://www.cs.princeton.edu/courses/archive/spr08/cos424/slides/clustering-2.pdf

## Sources
- http://en.wikipedia.org/wiki/Hierarchical_clustering
