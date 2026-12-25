---
layout: default
permalink: /Similarity_Functions
tags:
- distances
- nlp
title: Similarity Functions
---

## Similarity Functions

How to compute pair-wise similarity quickly? 
- take advantage of the structure of items, e.g. for documents: build [Inverted Index](Inverted_Index)
- approximate: use [Locality Sensitive Hashing](Locality_Sensitive_Hashing)

### Approximate
Signature-based

## When to use
- when a method needs pairs ranked by likeness: near duplicate documents, nearest neighbors of an item
- similarity is the opposite of [distance](Distance_Functions): high similarity = small distance
- a method that needs a distance can use $d = 1 - s$ when $s$ is between 0 and 1

## See also
- [Distance Functions](Distance_Functions)
- [Euclidean Distance](Euclidean_Distance)
- [Cosine Similarity](Cosine_Similarity)
