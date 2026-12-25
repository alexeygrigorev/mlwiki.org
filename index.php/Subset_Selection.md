---
layout: default
permalink: /Subset_Selection
tags:
- statistics
- machine-learning
title: Subset Selection
---

## Subset Selection
Or Wrapper approach

choose a subset of features using some learning method that will be used for building a classifier 

[Meta Learning](Meta_Learning)

- start with initial set of features 
- generate a new set by adding/removing a feature 
- then test the classifier on the validation set to see if the objective is improved or not

Usually isn't used for datasets with large dimensionality (e.g. text data) because it becomes too expensive

## Worked example
wrapper; validation accuracy; features $a$, $b$, $c$

- best single: $\{a\}$ - 0.78
- add: $\{a, b\}$ - 0.81; $\{a, c\}$ - 0.79 -> keep $\{a, b\}$
- add $c$: $\{a, b, c\}$ - 0.80 -> stop

result: $\{a, b\}$. Scores: validation set, the actual classifier

## Advantages and limitations
advantages:

- subsets scored by the real model: feature interactions count

limitations:

- each subset = a training run: expensive; large dimensionality (text) - not usable (see above)
- greedy add / remove: the best subset can be missed
- one validation set, many scores: the set gets overfitted

## Applications
- classification with a moderate number of features

## See also
- [Feature Selection](Feature_Selection)
- [Feature Filtering](Feature_Filtering)
- [Meta Learning](Meta_Learning)
