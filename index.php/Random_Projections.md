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
| **Definition** | An embedding of data into a random lower-dimensional subspace: by the Johnson-Lindenstrauss lemma, $N$ points can be embedded into a subspace of dimension $\log N$ with little distortion of the pairwise distances |
| **Why it works** | The Johnson-Lindenstrauss lemma (see Achlioptas2003) |
| **Target dimension** | $O(\log N)$ dimensions are enough for $N$ points at a fixed distortion level |
| **Used for** | Dimensionality reduction before clustering, search and learning |

by Johnson-Lidenstrauss Lemma (see Achlioptas2003) know that 
- we can always embed $N$ points into a subspace with dimensionality $\log N$
- with little distortion on pair-wise distances. 
- so let's do a very simple embedding
- pick up a random subspace $S$ and project all data on $S$ 

### Example
$\mathbf x = (3, 4)$, $R = (1, 1) / \sqrt{2}$

$R \mathbf x = 7/\sqrt{2} \approx 4.95$, $\vert\vert\mathbf x\vert\vert = 5$

## Applications
- $k \ll n$: cluster / classify $R \mathbf x \in \mathbb R^k$ instead of $\mathbf x \in \mathbb R^n$
- nearest neighbors in $\mathbb R^k$
- streaming sketches: $R \mathbf x$ updated online, $\mathbf x$ itself not stored

## See Also
- [Dot Product](Dot_Product)
- [Singular Value Decomposition](Singular_Value_Decomposition)
- [Reduced Rank Approximation](Reduced_Rank_Approximation)
- [Covariance Matrix](Covariance_Matrix)

## References
- Achlioptas, Dimitris. "Database-friendly random projections: Johnson-Lindenstrauss with binary coins." 2003. [http://www.sciencedirect.com/science/article/pii/S0022000003000254]
