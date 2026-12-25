---
layout: default
permalink: /Association_Rule_Based_Classification
tags:
- data-mining
- machine-learning
- rule-mining
title: Association Rule Based Classification
---

## Association Rule Based Classification
It is possible to use Association Rules for Classification. 

Usually this procedure involves two steps: 
- ass-rule-classification.png
- first step
- second step

CAR = Class Association Rules

## Worked example
100 labeled records; rule: age < 30, student = yes -> buys = yes

- antecedent: 25 records; buys = yes: 20 of 25
- support $= 20/100 = 0.2$; confidence $= 20/25 = 0.8$

parameters: min support, min confidence; order: confidence, then support
no rule fires -> default class

## See also
- [Association Rule Mining](Association_Rule_Mining)
- [Rule Mining](Rule_Mining)
- [Data Mining](Data_Mining)
