---
layout: default
permalink: /Feature_Filtering
tags:
- dimensionality-reduction
- feature-filtering
title: Feature Filtering
---
<!-- stub -->

## Feature Filtering
Given $D$ features $f_1, \ ... \ , f_D$ and outcome $Y$
- rank these features according to some criterion of "importance"
- keep only important ones

Important? 
- top $d$
- ones with scores above some threshold


Criteria of usefulness :
- Information Theory measures (Shannon's Information Measures))
- [Entropy-Based Ranking](Entropy-Based_Ranking)
- [Information Gain](Information_Gain)
- [Mutual Information](Mutual_Information)
- Odds Ratio
- [Chi-Squared Ranking](Chi-Squared_Ranking)


- All these functions capture the intuition that the best features for predicting the outcome $Y$ is ones that distribute very differently given values of $Y$
- Usually these functions measure (in)dependence between $f_i$ and $Y$ 
- the more dependent the feature is, the better it is for classification


E.g. $\chi^2$ measures how the results of an observation differs from the result expected according to the null hypothesis 
- lower values indicate less dependency 
- so for $\chi^2$ we want to take biggest values 


## Worked example
8 records; target: buys - 4 yes, 4 no; entropy of the target: 1

feature "used a coupon":

- used: 4 records, 3 yes / 1 no; entropy $-(0.75 \log_2 0.75 + 0.25 \log_2 0.25) \approx 0.81$
- not used: 4 records, 1 yes / 3 no; entropy $\approx 0.81$
- [Information Gain](Information_Gain): $1 - 0.81 = 0.19$

a feature with gain near 0 (same class mix in both groups) is filtered out

## Advantages and limitations
advantages:

- fast: each feature is scored once, no classifier is trained
- the ranking does not depend on a model

limitations:

- features are scored one by one: redundant copies all score high and all are kept
- a feature that is useless alone but useful with another feature scores low and is dropped

## Applications
- text categorization: thousands of terms, most of them useless (see Sources)
- first reduction step before expensive selection, e.g. [Subset Selection](Subset_Selection)

## See also
- [Feature Selection](Feature_Selection)
- [Information Gain](Information_Gain)
- [Entropy-Based Ranking](Entropy-Based_Ranking)
- [Chi-Squared Ranking](Chi-Squared_Ranking)

## Sources
- Sebastiani, Fabrizio. "[Machine learning](Machine_Learning) in automated text categorization." (2002). [link](http://arxiv.org/pdf/cs/0110053.pdf)
