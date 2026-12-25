---
layout: default
permalink: /Point-wise_Mutual_Information
tags:
- nlp
- statistics
title: Point-wise Mutual Information
---

## Point-wise Mutual Information

https://web.stanford.edu/~jurafsky/slp3/15.pdf

Measure of association 
good for words 
used for collocation extraction

PMI
PPMI 

Additive smoothing

https://svn.spraakdata.gu.se/repos/gerlof/pub/www/Docs/npmi-pfd.pdf

## How it works
$\text{PMI}(x, y) = \log_2 \cfrac{P(x, y)}{P(x) \, P(y)}$
- $P(x, y)$: $x$ and $y$ occur together
- $P(x)$, $P(y)$: probabilities of $x$ and $y$ alone

Interpretation:
- PMI > 0: together more often than by chance
- PMI = 0: independent
- PMI < 0: together less often than by chance

PPMI: negative values are replaced with 0



## Worked example
- count occurrences in 1000 windows: "cat" in 40, "sat" in 30, both in 12
- $P(\text{cat}) = 0.04$, $P(\text{sat}) = 0.03$, $P(\text{cat, sat}) = 0.012$
- $\text{PMI}(\text{cat, sat}) = \log_2 \frac{0.012}{0.04 \cdot 0.03} = \log_2 10 = 3.32$

i.e. they co-occur 10 times more often than independent words with such frequencies would



## Applications
- finding collocations in a corpus (see [Collocation Extraction](Collocation_Extraction))
- word association lists
- features for term extraction


## See also
- [Collocation Extraction](Collocation_Extraction)
- [Statistical Language Models](Statistical_Language_Models)
