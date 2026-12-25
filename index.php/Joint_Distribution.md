---
layout: default
permalink: /Joint_Distribution
tags:
- statistics
- probability
- distributions
title: Joint Distribution
---

## Joint Distribution

https://www.google.fr/search?q=joint+vs+conditional+distribution

For a categorical variable the distribution is given by the frequencies (relative frequencies) of the observations. 

The *joint distribution* of two categorical variables is the frequency of the observations for the 2 variables, considered as a combination

- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)
Stat Inference

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- the joint cumulative distribution function accumulates the joint probabilities: $F(x, y) = P(X \leqslant x, \ Y \leqslant y)$
- for categorical variables it is the cumulative sum of the joint frequency table up to the cell $(x, y)$

{% include distribution-calculator.html type="joint" title="Joint Distribution Calculator" defaults='{}' %}

## Relations
- the [Marginal Distribution](Marginal_Distribution) of one variable is obtained from the joint distribution by summing over all values of the other variable
- conditioning the joint distribution on one variable gives the [Conditional Distribution](Conditional_Distribution) of the other
- the two variables are independent exactly when the joint distribution is the product of the marginals: $P(X = x, \ Y = y) = P(X = x) \cdot P(Y = y)$

## See also
- [Marginal Distribution](Marginal_Distribution)
- [Conditional Distribution](Conditional_Distribution)
- [Contingency Table](Contingency_Table)
