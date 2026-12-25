---
layout: default
permalink: /Rule_Mining
tags:
- rule-mining
title: Rule Mining
---

## Rule Mining
This is a specialization of [Data Mining](Data_Mining) that deals with rules
- *rules* or *patterns* - [correlation](Correlation) between features 

E.g. 
- like, lot $\Rightarrow$ positive
- not, like $\Rightarrow$ negative 



http://www.analysis-of-patterns.net/files/bgoethals.pdf


## Worked Example
${A, B, C, D, E, F}$
- $T_1 = \{A,B,D,E\}$
- $T_2 = \{A,B,C,D,F\}$
- $T_3 = \{B,D,F\}$
- $T_4 = \{C,E,F\}$

Task:
- Find rules $X \to A$ ($A$ = Apple) with support threshold 50%
- Calculate the confidence of these rules
- Are there redundant rules?


Frequent items with support 50%:
- $[A, B, C, D, E, F, DF, BF, AD, BD, AB, CF, BDF, ABD]$ - calculated with [Apriori](Apriori)
- ones that involve $A$: $[A, AD, AB, ABD]$
- so, rules are $\varnothing \to A, B \to A, D \to A, BD \to A$


Confidence:
- $\text{conf}(\varnothing \to A) = \cfrac{\text{supp}(\varnothing \to A)}{\text{supp}(\varnothing)} = \cfrac{2}{4}$
- $\text{conf}(B \to A) = \cfrac{\text{supp}(B \to A)}{\text{supp}(B)} = \cfrac{2}{3}$
- $\text{conf}(D \to A) = \cfrac{\text{supp}(D \to A)}{\text{supp}(D)} = \cfrac{2}{3}$
- $\text{conf}(BD \to A) =  \cfrac{\text{supp}(BD \to A)}{\text{supp}(BD)} = \cfrac{2}{3}$

Redundant rules
- the rule $BD \to A$ is redundant because we have $B \to A$ and $D \to A$

## Source
- [Data Mining (UFRT)](Data_Mining_%28UFRT%29)
- [Web Intelligence and Big Data (coursera)](Web_Intelligence_and_Big_Data_%28coursera%29)
