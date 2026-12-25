---
layout: default
permalink: /Word_Sense_Disambiguation
tags:
- nlp
title: Word Sense Disambiguation
---

## Word Sense Disambiguation
WSD is an [NLP](NLP) problem of assigning concepts to words 

Any automatic WSD algorithm does at least the following:
- defining a "sense repository" that describes different concepts 
- assigning concepts to words in context 

- Ambiguity: one word is related to several concepts
- Variability: several different words are related to the same concept

If we link all words and concepts, we'll get a *Semantic Network*
- for example, [WordNet](WordNet) is such a network

## How it works
- input: word + its sentence; output: one sense from the repository
- knowledge-based: overlap between the context and the definition / examples of each sense; largest overlap wins
- supervised: training sentences with senses marked; features = neighbouring words
- unsupervised: cluster occurrences; cluster = sense, repository is not needed

## Applications
- IR: query word -> documents with the intended sense only
- machine translation: translation depends on the sense
- classification: senses instead of raw words as features (less ambiguous)


## See also
- [WordNet](WordNet)
- [Lexical Semantics](Lexical_Semantics)
