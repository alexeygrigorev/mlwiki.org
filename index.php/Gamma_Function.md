---
layout: default
permalink: /Gamma_Function
tags:
- calculus
- statistics
title: Gamma Function
---

## Gamma Function

for integers, [Factorial](Factorial) $x! = x\, (x - 1)!$ 
what if $x$ is not an integer? 

can use the Gamma Function:

$x! = \Gamma(x + 1) = \int\limits_{t=0}^\infty t^x\, e^{-t}\, dt$

## Worked Example

for positive integers: Gamma(n) = (n - 1)!
- Gamma(5) = 4! = 24
- Gamma(1) = 0! = 1

half integers work too: Gamma(1/2) = sqrt(pi) = 1.7725...

## Properties

- Gamma(x + 1) = x Gamma(x) - the same recurrence as the factorial
- defined for all real x except 0 and the negative integers
- Gamma(n) = (n - 1)! is why the Gamma function is called a generalization of the factorial

## Applications

- Gamma distribution, chi-squared distribution: Gamma shows up in the density
- factorials of non-integers in combinatorics
- Gamma prior for rate parameters in Bayesian models

## See Also

- [Factorial](Factorial)
- [Chi-Squared Distribution](Chi-Squared_Distribution)


## Sources
- [Calculus: Single Variable (coursera)](Calculus__Single_Variable_%28coursera%29)
