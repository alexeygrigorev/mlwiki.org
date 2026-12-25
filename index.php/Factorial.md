---
layout: default
permalink: /Factorial
tags:
- calculus
- combinatorics
title: Factorial
---

## Factorial

for integers, [Factorial](Factorial) $x! = x\, (x - 1)!$ 
what if $x$ is not an integer? 

can use the [Gamma Function](Gamma_Function):

$x! = \Gamma(x + 1) = \int\limits_{t=0}^\infty t^x\, e^{-t}\, dt$

Stirling Formula 

Very useful in [Probability](Probability)

$\ln (x!) = x\, \ln x - x + O(\ln x)$ 
$x! = \sqrt{2\pi x}\, \left( \cfrac{x}{e} \right)^x\, \left( 1 + O(\cfrac{1}{x}) \right)$

## Worked Example

5! = 120, as 5 * 4 * 3 * 2 * 1.
6! / 3! = 720 / 6 = 120 too.
and 0! = 1, this is a definition, there is nothing to compute.

## Properties

- recursion: n! = n * (n - 1)!
- grows very fast, faster than a^n for any fixed a
- n! is the number of ways to order n different things

## Applications

- permutations and combinations are full of factorials
- taylor series: x^k / k!
- stirling's formula (above) when n is large, in probability

## See Also

- [Gamma Function](Gamma_Function)
- [Permutations](Permutations)
- [Combinations](Combinations)
- [Binomial Series](Binomial_Series)
