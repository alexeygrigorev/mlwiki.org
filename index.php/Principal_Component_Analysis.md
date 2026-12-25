---
layout: default
permalink: /Principal_Component_Analysis
tags:
- algebra
- machine-learning
title: Principal Component Analysis
---
## Principal Component Analysis
Principal Component Analysis is the most popular and commonly used technique for [Dimensionality Reduction](Dimensionality_Reduction)

Suppose we want to reduce from 2D to 1D
- <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/dim-red-intuition.png" alt="Image">
- how to find the best projection line? 

We want to find a line which would give us the smallest square [distance](Distance_Functions) from the data points to their projection
- http://stolzen.googlecode.com/svn/trunk/courses/coursera/Machine%20Learning/figures/pca-projection-error
- the sum of squared length of projection liens is called a *projection error*

Before running PCA it's a good idea to perform [Feature Scaling](Feature_Scaling)
- so features have zero mean and
- comparable ranges of values 

To reduce from $N$-dim to $K$-dim
- we find a direction (a vector $u^{(1)} \in \mathbb{R}^n$, say $n = 2$)
- we project the data onto this direction
- and we want the projection error to be as small as possible
- doesn't matter if $u^{(1)}$ is 



## Try it

The projection from above, computed. The red line is the first principal component, its share of the variance is printed below. The button draws the projections of the points onto it.

{% include model-playground.html mode="pca" title="PCA" %}

## Worked example
points (1, 1), (2, 2), (3, 3); 2D -> 1D

- mean (2, 2); centered: (-1, -1), (0, 0), (1, 1)
- points are on $y = x$: $u^{(1)} = (1, 1) / \sqrt{2}$
- projections: $-\sqrt{2}$, $0$, $\sqrt{2}$
- projection error: 0 (data is 1D in fact)

## Advantages and limitations
advantages:

- fewer features: faster training, less overfitting
- components: uncorrelated, sorted by variance
- 2-3 components: plottable

limitations:

- linear only: curved structure - not captured
- a component = mix of all features: hard to interpret
- scale matters: [Feature Scaling](Feature_Scaling) first (see above)

## Applications
- visualization: project to 2D / 3D, plot
- compression: $k$ components instead of $n$ features
- preprocessing for [Cluster Analysis](Cluster_Analysis), classification
- noise: drop low-variance components

## See also
- Dimensionality Reduction

## Sources
- [Machine Learning (coursera)](Machine_Learning_%28coursera%29)
