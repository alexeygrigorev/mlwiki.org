---
layout: default
permalink: /KNN
tags:
- machine-learning
- statistics
title: KNN
---

## $K$ Nearest Neighbors


KNN [Graph](Graph)
a graph that contains links only between $k$ closest neighborhoods 
used in 


## [Machine Learning](Machine_Learning) and [Statistics](Statistics)
Simple and popular method for many areas of [machine learning](Machine_Learning), [statistics](Statistics) and beyond


### Regression Problem
- predict the average of the target values of the $k$ nearest neighbors
- the average can be weighted by distance: closer neighbors contribute more



### Classification Problem
- predict the most frequent class among the $k$ nearest neighbors
- the neighbors vote, and the majority class wins



### [Cluster Analysis](Cluster_Analysis)
KNN approach is used in [SNN Clustering](SNN_Clustering)
- can use the number of shared neighbors as a similarity measure



### Probability Density Estimation
- If $k$th nearest neighbor is close, then the region is most likely of high density
- so the [distance](Distance_Functions) to $k$th neighbor gives a measure of density of a point
- can use it with [Euclidean Distance](Euclidean_Distance), [Cosine Similarity](Cosine_Similarity) or SNN Similarity (see SNN Clustering)



## [Curse of Dimensionality](Curse_of_Dimensionality)
Also note that for high dimensional data many distance/similarity measures become less meaningful 
- especially Euclidean Distance
- can use special functions that can handle high dimensional data: SNN Similarity (see SNN Clustering)


## Indexing for KNN Queries
Brute force search for $k$NN takes $O(N)$ where $N$ is the size of the [database](Database)
- need to use [Multi-Dimensional Indexes](Multi-Dimensional_Indexes), for example, [trees](Tree): [Kd-Trees](Kd-Trees) or [R-Tree](R-Tree)s
- however for high dimensional data tree performance degrades from $O(\log N)$ to $O(N)$
- see Weber98: all indexing techniques degrade to linear search for large dimensionality
- also can't use classical hash-based indexes (like [Linear Hashing](Linear_Hashing) or [Extensible Hashing](Extensible_Hashing)): they aim at exact match and don't handle KNN queries

Trees
- [Metric Trees](Metric_Trees)
- Spill-Trees gives approximate answer to KNN
- both don't work well in high dimensions, but can apply [Random Projections](Random_Projections) to make them work


Hashes:


### Dealing with High Dimensionality
How to deal with the [Curse of Dimensionality](Curse_of_Dimensionality)?

Pre-aggregating data:
- can use [Locality Sensitive Hashing](Locality_Sensitive_Hashing): probabilistic/approximate indexing techniques that return the true KNNs most of the time correctly  
- it would put data items into hash buckets, and when we look for KNN of $q$, we look into buckets where $q$ landed
- alternatively, can use [canopies](Canopy_Clustering)




## Try it

- move the query point, change $k$
- circled points = the neighbours that vote
- below: leave-one-out accuracy for this $k$ (every point is classified by all the others)

{% include model-playground.html mode="knn" title="KNN" %}

## Worked example
train: (1, 1) red, (2, 1) red, (5, 5) blue, (6, 5) blue; query (2, 2); $k = 3$

- $d((2,2), (2,1)) = 1$
- $d((2,2), (1,1)) = \sqrt{2} \approx 1.41$
- $d((2,2), (5,5)) = \sqrt{18} \approx 4.24$
- $d((2,2), (6,5)) = 5$

3 nearest: red, red, blue -> red

## Training and parameters
training: none - store the data, search at query time

- $k$: by [Cross-Validation](Cross-Validation); small $k$ - noisy, large $k$ - smooth
- metric: Euclidean, [Cosine Similarity](Cosine_Similarity), ...
- scaling: large-scale features dominate $d$

## See also
- [Euclidean Distance](Euclidean_Distance)
- [Distance Functions](Distance_Functions)
- [Locality Sensitive Hashing](Locality_Sensitive_Hashing)

## References
- Weber, Roger, Hans-Jörg Schek, and Stephen Blott. "A quantitative analysis and performance study for similarity-search methods in high-dimensional spaces." 1998. [link](http://www.vldb.org/conf/1998/p194.pdf)
- Nearest-Neighbor Methods in Learning and Vision: Theory and Practice [link](http://people.csail.mit.edu/gregory/annbook/book.html)

## Sources
- Ertöz, Levent, Michael Steinbach, and Vipin Kumar. "Finding clusters of different sizes, shapes, and densities in noisy, high dimensional data." 2003. [link](http://static.msi.umn.edu/rreports/2003/73.pdf)


Categories:Machine Learning
Categories:Statistics