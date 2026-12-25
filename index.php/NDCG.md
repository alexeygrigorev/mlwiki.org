---
layout: default
permalink: /NDCG
tags:
- information-retrieval
- model-performance-evaluation
title: NDCG
---

## NDCG

Discounted cumulative gain (DCG) 
DCG measures the usefulness, or gain, of a document based on its position in the result list

Two assumptions are made in using DCG and its related measures.

1. Highly relevant documents are more useful when appearing earlier in a search engine result list (have higher ranks)
2. Highly relevant documents are more useful than marginally relevant documents, which are in turn more useful than irrelevant documents.

sum(rel[i] / log2(i) for i in range(p))
rel[i] - relevance of result i
p - rank position p

alternative: 

sum((2 ** rel[i] - 1) / log2(i + 1) for range(p))

## Formula
- $\text{DCG} = \sum_{i=1}^{p} \cfrac{\text{rel}_i}{\log_2(i + 1)}$, $\text{rel}_i$ = relevance at position $i$
- $\text{NDCG} = \cfrac{\text{DCG}}{\text{IDCG}}$
- IDCG = DCG of the ideal order (relevance sorted, highest first)

## Worked example
Ranking with relevance grades 2, 3, 0 (in this order):
- $\text{DCG} = 2 / \log_2 2 + 3 / \log_2 3 + 0 / \log_2 4 = 2 + 1.89 = 3.89$
- ideal order 3, 2, 0: $\text{IDCG} = 3 / \log_2 2 + 2 / \log_2 3 + 0 = 3 + 1.26 = 4.26$
- $\text{NDCG} = 3.89 / 4.26 \approx 0.91$
- the loss comes from the grade 3 document sitting in position 2, not position 1

## When to use
- ranked results with graded relevance (e.g. grades 0 to 3)
- binary relevance only: precision at $k$ or mean average precision are simpler
- needs judged relevance grades: without them NDCG cannot be computed

## See also
- [Information Retrieval](Information_Retrieval)
- [Precision and Recall](Precision_and_Recall)
- [Similarity Functions](Similarity_Functions)

## Interactive

You put in rel, the relevance grades in rank order. You get DCG, IDCG and NDCG back, at k = p and at k = 5, where p is the number of grades.

{% include metrics-explorer.html mode="ndcg" title="NDCG Calculator" %}
