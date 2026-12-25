---
layout: default
permalink: /Tree_Diagrams
tags:
- probability
- statistics
title: Tree Diagrams
---

## Tree Diagrams (probability)

It's a tool to organize outcomes/probabilities 

T ree diagrams
Tree diagrams are a tool to organize outcomes and probabilities around the structure of
the data. They are most useful when two or more processes occur in a sequence and each
process is conditioned on its predecessors.
The smallpox data fit this description. We see the population as split by inoculation:
yes and no. Following this split, survival rates were observed for each group. This structure
is reflected in the tree diagram shown in Figure 2.17. The first branch for inoculation
is said to be the primary branch while the other branches are secondary.

Figure 2.17: A tree diagram of the smallpox data set.

Useful when 2 or more processes occur in a sequence and each process is conditioned in its predecessors 

Foundation for [Decision Tree (Decision Theory)](Decision_Tree_%28Decision_Theory%29)

## Formula

- probability of a path = product of the probabilities along the path
- probability of an event = sum of the probabilities of its paths

## Worked Example

P(rain) = 0.3. P(umbrella | rain) = 0.9, P(umbrella | no rain) = 0.2.
- path rain + umbrella: 0.3 x 0.9 = 0.27
- path no rain + umbrella: 0.7 x 0.2 = 0.14
- P(umbrella) = 0.27 + 0.14 = 0.41

## Properties

- branches out of one node sum to 1
- one complete path = one outcome of the whole sequence
- the tree explodes quickly: it is only practical for short sequences

## Applications

- multi stage experiments, e.g. draws without replacement
- medical test: disease status first, test result second
- event tree behind a decision analysis

## See Also

- [Conditional Probability](Conditional_Probability)
- [Law of Total Probability](Law_of_Total_Probability)
- [Bayes Theorem](Bayes_Theorem)
