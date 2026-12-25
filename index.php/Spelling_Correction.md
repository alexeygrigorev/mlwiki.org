---
layout: default
permalink: /Spelling_Correction
tags:
- nlp
- information-retrieval
title: Spelling Correction
---

## Spelling Correction
Spelling (Orthographic) mistakes in [NLP](NLP) may be caused:
- person 
- OCR misrecognition

## Correction of Isolated Words
- Usually done by checking each token against some dictionary 
- if the words is not there - try to find the closest one in terms of Edit Distance
- Edit distance may be weighed to account for frequent typos (e.g. q -> a) or frequent mis-recognitions (D -> O)

## Worked example
- user types "teh": not in the dictionary
- distances: teh -> the = 2 (two substitutions; or delete + insert at the end), teh -> ten = 2, teh -> tea = 1 (only last letter differs)
- plain edit distance would propose "tea"
- but swapping neighbour letters is a frequent typo, so with weighted distance "the" wins

## Applications
- search engines: a misspelled query word otherwise returns nothing
- word processors
- OCR post-processing: misrecognized characters produce words not in the dictionary


## See also
- [Text Normalization](Text_Normalization)
- [Tokenization](Tokenization)


## Sources
- [Information Retrieval (UFRT)](Information_Retrieval_%28UFRT%29)
