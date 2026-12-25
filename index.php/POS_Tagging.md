---
layout: default
permalink: /POS_Tagging
tags:
- nlp
title: POS Tagging
---

## POS Tagging
Part-of-speech tagging: assign a grammatical category (a tag) to each token
- tags mark nouns, verbs, adjectives, determiners, etc
- the tag depends on the word itself and on the neighbours: same form can be a noun in one sentence and a verb in another one, so a dictionary of forms is not enough


## Penn Treebank POS Scheme
This is a classification scheme of linguistic types with 45 tags for tokens and punctuation schemes

## Applications
### Extracting Noun Phrases
- noun phrases are sequences of adjectives and nouns: the tags mark their boundaries, so they can be extracted for indexing and search

## [Math-Aware POS Tagging](Math-Aware_POS_Tagging)
Some tweaking is needed to get POS tagging to work with formulas
- main idea: replace Math formula tokens with some hash prepended with "MATH_" or "FORMULA_" and then apply POS Tagging

## Worked example
Example: "The cat sat"
- The -> DT (determiner)
- cat -> NN (singular noun)
- sat -> VBD (verb, past tense)


## See also
- [Tokenization](Tokenization)
- [NLP Pipeline](NLP_Pipeline)
