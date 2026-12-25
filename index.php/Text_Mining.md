---
layout: default
permalink: /Text_Mining
tags:
- nlp
- data-mining
title: Text Mining
---

## Text Mining

Document Representation:
- [Vector Space Models](Vector_Space_Models) bag of words
- [Language Models](Language_Models) - as a Probability Distribution over words

### Textual Data
Properties of textual data
- dimensionality is very large, but vectors are very sparse
  - e.g. vocabulary size $\vert V \vert = 10^5$, but documents may contain only 500 distinct words
  - or even less - when we consider sentences or tweets
- lexicon of document may be large, but words are typically correlated with each other 
  - so number of concepts ("principal components") is $\ll \vert V \vert$
  - want to account for that 
- number of words across different documents may wary a lot
  - so need to normalize

- Berry, Michael W., Susan T. Dumais, and Gavin W. O'Brien. "Using linear algebra for intelligent information retrieval." (1995). [http://machinelearningtext.pbworks.com/w/file/fetch/47378285/lsiPaper_ut-cs-94-270.pdf]

## How it works
1. text processing first: tokenization, normalization, stop words removal
2. document representation: e.g. a vector of term weights, or a probability distribution over words
3. then usual data mining on this representation:
   - classification: documents -> known categories
   - clustering: group similar documents
   - extraction: terms, names, relations

## Applications
- classification of incoming documents and messages
- grouping news articles / papers by topic
- term and named entity extraction from large collections
- search in collections too large to read


## See also
- [Information Retrieval](Information_Retrieval)
- [Topic Models](Topic_Models)
