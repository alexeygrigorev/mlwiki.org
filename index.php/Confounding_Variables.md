---
layout: default
permalink: /Confounding_Variables
tags:
- statistics
title: Confounding Variables
---

### Confounding Variables
There also can be confounding variables:
- a *confounding variable* is associated with the explanatory variable and causes the outcome to change
: it's impossible to know whether to attribute changes in the outcome to changes in the explanatory variable or in the confounding variable

Confounding variables:
: <img src="http://stolzen.googlecode.com/svn/trunk/courses/coursera/Statistics%20Making%20Sense%20of%20Data/figures/experiment-confounders.png" />

- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)

## Worked Example

in summer: more ice cream sold, more people drown.
ice cream causes drowning? obviously not.
it is hot: people buy ice cream, and people go swimming.
heat is the confounder, it sits behind both.

## Properties

- associated with the explanatory variable, and it changes the outcome (definition above)
- random assignment helps: the confounder ends up balanced between the groups, on average
- a variable that comes after the treatment is not a confounder. controlling for it can actually add bias

## Applications

- why experiments randomize
- reading observational studies: is there a heat in this study?
- stratify by the confounder (age groups etc.) and compare inside the groups

## See Also

- [Lurking Variables](Lurking_Variables)
- [Variables in Observations](Variables_in_Observations)
- [Observational Studies](Observational_Studies)
- [Bias](Bias)
