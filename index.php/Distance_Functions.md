---
layout: default
permalink: /Distance_Functions
tags:
- distances
- norms
title: Distance Functions
---

## Distance
A metric function (or distance) is a generalization of geometric distance (i.e. [Euclidean Distance](Euclidean_Distance))


Direct similarity measures are not always reliable for high-dimensional clustering (see Guha1999)
- Euclidean Distance
- Edit Distance


Similarity is the opposite of distance
- usually can be turned to distance 
- [Cosine Similarity](Cosine_Similarity) and [Dot Product](Dot_Product)
- Jaccard Coefficient


Non-metric
- KL Divergence


## Resources
- Strehl, Alexander, Joydeep Ghosh, and Raymond Mooney. "Impact of similarity measures on web-page clustering." 2000. [link](http://strehl.com/download/strehl-aaai00.pdf)
- Guha, Sudipto, Rajeev Rastogi, and Kyuseok Shim. "ROCK: A robust clustering algorithm for categorical attributes." 1999. [link](http://www.cacs.louisiana.edu/~jyoon/grad/adb/References/clustering/ROCK-clus99icde.pdf)


## When to use
- the distance function is picked before clustering or nearest neighbor search: it decides which points count as close
- numeric features on comparable scales: Euclidean distance
- sparse vectors, direction matters more than length: a similarity such as [Cosine Similarity](Cosine_Similarity)

## See also
- [Euclidean Distance](Euclidean_Distance)
- [Similarity Functions](Similarity_Functions)
- [Cosine Similarity](Cosine_Similarity)

## Source
- http://en.wikipedia.org/wiki/Metric_%28mathematics%29
