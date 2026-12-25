---
layout: default
permalink: /Topic_Models
tags:
- document-clustering
- topic-models
title: Topic Models
---

## Topic Models
Topic models is a probabilistic approach to [Document Clustering](Document_Clustering):
- create a probabilistic generative model for text documents
- represent corpus as a function of hidden variables 


Notation and problem:
- $D_1, \ ... \ , D_n$ are documents
- $T_1, \ ... \ , T_k$ are topics (sort of "clusters")
- each document may belong to several topics - so these "clusters" are Fuzzy
- [probability](Probability) of $D_i$ belonging to $T_j$ is $P(T_j \mid D_i)$
- but cluster membership is secondary in this problem
- the main problem is to find latent topics that generated documents - which is why it's called Topic Modeling 
- let $t_1, \ ... \ , t_d$ be $d$ terms from the lexicon
- then the probability that $t_l$ occurs in $T_j$ is $P(t_l \mid T_j)$


Thus, we need to estimate the following probabilities:
- $P(T_j \mid D_i)$ and $P(t_l \mid T_j)$
- usually parameters are learned via maximum likelihood methods like Expectation Maximization


There are two types of Topic Modeling techniques:
- [Probabilistic LSA](Probabilistic_LSA)
- Latent Dirichlet Allocation


## Worked example
- $P(T_1 \mid D) = 0.8$, $P(T_2 \mid D) = 0.2$
- $P(\text{cat} \mid T_1) = 0.1$, $P(\text{cat} \mid T_2) = 0.01$
- $P(\text{cat} \mid D) = \sum_j P(\text{cat} \mid T_j) \, P(T_j \mid D) = 0.8 \cdot 0.1 + 0.2 \cdot 0.01 = 0.082$

## Applications
- collections by subject; browsing / search through topics
- recommendations: similar $P(T_j \mid D_i)$ mixture
- $P(T_j \mid D_i)$ as classification features


## See also
- [Probabilistic LSA](Probabilistic_LSA)
- [Latent Semantic Analysis](Latent_Semantic_Analysis)


## Sources
- Aggarwal, Charu C., and ChengXiang Zhai. "A survey of text clustering algorithms." Mining Text Data. Springer US, 2012. [link](http://ir.nmu.org.ua/bitstream/handle/123456789/144935/d1784ebed3eab2708026b202b2b65309.pdf?sequence=1#page=90)
