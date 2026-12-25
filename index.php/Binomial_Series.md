---
layout: default
permalink: /Binomial_Series
tags:
- calculus
title: Binomial Series
---

## Binomial Series
(1 + x)^{\alpha} = 1 + \alpha\, x + \cfrac{1}{2!}\, \alpha\, (\alpha - 1)\, x^2 + \cfrac{1}{3!}\, \alpha\, (\alpha - 1)\, (\alpha - 2)\, x^3 + \ ... \ + {\alpha \choose l}\, x^k + \ ...$

${\alpha \choose k} = \cfrac{\alpha\, (\alpha - 1) \ ... \ (\alpha - k + 1)}{k!}$

Examples:

- $\alpha = 2: 1 + 2x + x^2$
- $\alpha = -1: (1 - x + x^2 - x^3 + x^4 - \ ...)$ 
- $\alpha = \cfrac{1}{2}: 1 + \cfrac{1}{2}\, x - \cfrac{1}{8}\, x^2 + \cfrac{1}{16}\, x^3 - \ ...$ (for $\vert x\vert<1$)

## Properties

- alpha a non negative integer: the series stops after alpha + 1 terms - this is the usual binomial expansion
- otherwise it converges for |x| < 1 (and diverges for |x| > 1)
- the generalized coefficient above is never 0 when alpha is not an integer, so the series really is infinite then

## Applications

- roots: alpha = 1/2, x = 0.1 gives sqrt(1.1) = 1 + 0.05 - 0.00125 = 1.04875 (true value: 1.04881)
- (1 + x)^alpha approximations inside probability derivations
- generating functions in combinatorics

## See Also

- [Taylor Series](Taylor_Series)
- [Geometric Series](Geometric_Series)
- [Combinations](Combinations)
- [Factorial](Factorial)


## Sources
- [Calculus: Single Variable (coursera)](Calculus__Single_Variable_%28coursera%29)
