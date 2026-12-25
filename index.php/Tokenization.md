---
layout: default
permalink: /Tokenization
tags:
- information-retrieval
- nlp
title: Tokenization
---
## Tokenization
Tokenization is a part of [NLP Pipeline](NLP_Pipeline) and it's common in almost any [NLP](NLP) or [Information Retrieval](Information_Retrieval) task


Tokenization can be of two types:
- Decompose text into sentences 
- Decompose sentences into tokens


## Word Split
Usual tokenization is given a text, split it s.t. individual words can be accessed 

For example
- "The quick brown fox jumps over the lazy dog" -> 
- ['The', 'quick', 'brown', 'fox', 'jumps', 'over', 'the', 'lazy', 'dog']

Need to be careful with special cases:
- Numbers
- Los Angeles - may be one token, not two
- Punctuation is important:
- email@gmail.com - dot inside email
- U.S.A. - watch out for dots inside the token 
- Mr. Durand - one person
- see also [Text Normalization](Text_Normalization)


In some languages it's difficult
- e.g. German, Chinese 


## Sentence Split
Main challenge: distinguish between full stop dot and dot in abbreviations



## [NLP Pipeline](NLP_Pipeline)
- Tokenization is usually the very first step in NLP and IR applications 
- Then it can be followed by 
- [Stop Word Removal](Stop_Words)
- Lemmatization
- building a [Vector Space Model](Vector_Space_Model) or [Inverted Index](Inverted_Index)
- etc


## Applications
Applications
- first step of indexing documents in a search engine
- training and applying language models
- counting word frequencies
- and of basically every later step that works on words or sentences


## See also
- [Text Normalization](Text_Normalization)
- [Stop Words](Stop_Words)


## Sources
- [Information Retrieval (UFRT)](Information_Retrieval_%28UFRT%29)
