---
layout: default
permalink: /Independent_and_Identically_Distributed
tags:
- statistics
- probability
title: Independent and Identically Distributed
---

## Independent and Identically Distributed

IDD 

Independent - invididual observations don't affect each other 
Identically distributed - some shape and center

## Worked Example

coin tosses. fair coin, 3 tosses:
the tosses do not influence each other, and each one is heads with p = 0.5
so P(HHH) = 0.5 * 0.5 * 0.5 = 0.125

stock prices are not like this: today's price depends on yesterday's, and the distribution moves.

## Properties

- independent: multiply the probabilities
- identically distributed: same distribution, hence same mean and variance
- both together is what most of the classical theorems assume

## Applications

- LLN, CLT: this is their setup
- train/test split: rows treated as iid draws
- sampling for quality control, stable process

## See Also

- [Independence](Independence)
- [Random Variable](Random_Variable)
- [Sampling](Sampling)
- [Central Limit Theorem](Central_Limit_Theorem)
