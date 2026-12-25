---
layout: default
permalink: /Feature_Normalization
tags:
- data-transformation
- statistics
title: Feature Normalization
---
## Data Normalization
Typically, *normalization* refers to
- transforming all values of some continuous variable to the same scale
- it's done at the [Data Transformation](Data_Transformation) stage

There are several approaches 
- Min-Max
- $Z$-score


## Min-Max Normalization
Min-max normalization
- normalize to scale $[\text{new_min}_A, \text{new_max}_A]$
- for each new value, calculate $v'= \cfrac{v - \text{min}_A}{\text{max}_A - \text{min}_A} \cdot (\text{new_max}_A - \text{new_min}_A) + \text{new_min}_A$
- the easiest model
- not always good - if there are [outliers](Outliers) 

Example
- income range between 12K to 98K
- want to normalize to $[0.0, 1.0]$. 
- so, for 73K have $\cfrac{73-12}{98-12} \approx 0.709$


## $Z$-score Normalization
$v'= \cfrac{v - \mu_A}{\sigma_A}$
- $\mu_A$ is [Mean](Mean) of $A$ and $\sigma_A$ is Standard Deviation
- less susceptible to outliers 

Example 
- Assume that $\mu = 54K$ and $\sigma = 16K$
- So 73K becomes 1.19 


## Properties
Min-Max:
- all values land in $[\text{new_min}_A, \text{new_max}_A]$
- order is kept: larger value, larger normalized value

$Z$-score:
- transformed values have [Mean](Mean) $0$ and standard deviation $1$
- order is kept, but values are not bounded: far from $\mu_A$ means a large $\vert z\vert$

Both:
- one feature at a time
- parameters ($\text{min}_A$, $\text{max}_A$, $\mu_A$, $\sigma_A$) are computed from the values of that feature


## Usages
- to help [Gradient Descent](Gradient_Descent) converge faster, typically normalize to $[-1, 1]$ 

## See Also
- [Covariance Matrix](Covariance_Matrix)
- [Dot Product](Dot_Product)
- [Frobenius Norm](Frobenius_Norm)

## Sources
- [Data Mining (UFRT)](Data_Mining_%28UFRT%29)
- [Machine Learning (coursera)](Machine_Learning_%28coursera%29)
