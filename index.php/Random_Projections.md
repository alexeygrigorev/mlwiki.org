---
layout: default
permalink: /Random_Projections
tags:
- dimensionality-reduction
- machine-learning
title: Random Projections
---

## Random Projections

| | |
| --- | --- |
| **Definition** | Projecting high-dimensional data onto a random lower-dimensional subspace while keeping pairwise distances almost unchanged |
| **Why it works** | The Johnson-Lindenstrauss lemma |
| **Target dimension** | $O(\log N)$ dimensions are enough for $N$ points at a fixed distortion level |
| **Used for** | Dimensionality reduction before clustering, search and learning |

by Johnson-Lidenstrauss Lemma (see Achlioptas2003) know that 
- we can always embed $N$ points into a subspace with dimensionality $\log N$
- with little distortion on pair-wise distances. 
- so let's do a very simple embedding
- pick up a random subspace $S$ and project all data on $S$ 

## See Also
- [Dot Product](Dot_Product)
- [Singular Value Decomposition](Singular_Value_Decomposition)
- [Reduced Rank Approximation](Reduced_Rank_Approximation)
- [Covariance Matrix](Covariance_Matrix)

## References
- Achlioptas, Dimitris. "Database-friendly random projections: Johnson-Lindenstrauss with binary coins." 2003. [http://www.sciencedirect.com/science/article/pii/S0022000003000254]
