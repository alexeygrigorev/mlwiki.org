---
layout: default
permalink: /Feature_Selection
tags:
- feature-selection
- machine-learning
title: Feature Selection
---

## Feature Selection

Feature selection: from $D$ features keep a subset, drop the rest, train on the subset only.

## Text Mining
In text mining, Feature selection is sometimes known as Term "Selection"

## Text Clustering
Liu, Tao, et al. "An evaluation on feature selection for text clustering." 2003. [http://www.aaai.org/Papers/ICML/2003/ICML03-065.pdf pdf]

M. Dash and H. Liu, \Feature selection for clustering," 2000.
P. Mitra, C. Murthy, and S. Pal, \Unsupervised feature selection using feature similarity," 2002.
L. Yu and H. Liu, \Feature selection for high-dimensional data: a fast correlation based ¯ltersolution," 2003.
J. Dy and C. Brodley, \Feature selection for unsupervised learning," 2004.

## How it works
two families:

- filters: score each feature on its own, keep the best ones - [Feature Filtering](Feature_Filtering)
- wrappers: generate candidate subsets, score each subset with the actual model - [Subset Selection](Subset_Selection)

## Advantages and limitations
advantages:

- fewer features: less overfitting, faster training, cheaper data collection

limitations:

- the best subset depends on the model and on the scoring criterion
- wrapper search is expensive for many features (see [Subset Selection](Subset_Selection))

## See also
- [Feature Filtering](Feature_Filtering)
- [Subset Selection](Subset_Selection)
- [Dimensionality Reduction](Dimensionality_Reduction)
- [Information Gain](Information_Gain)
