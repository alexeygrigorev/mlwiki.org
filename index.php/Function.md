---
layout: default
permalink: /Function
tags:
- calculus
- linear-algebra
- mathematics
title: Function
---
## Function
In mathematics, a function $f(\cdot)$ is a set of pairs $x, f(x)$, where
- $x$ is input, $f(x)$ is output 
- all possible inputs $x$ that a function can take is the *domain* of $f$
- all possible outputs $f(x)$ of a function $f(\cdot)$ is the *range* of $f$

<img src="/assets/images/alexeygrigorev.com/function.svg" alt="Image" />

## Operations on Functions
### Composition
For two functions $f$ and $g$, composition is $f \circ g$
- $(f \circ g) (x) = f(g(x))$
- $g$ is applied first, then $f$ 

<img src="/assets/images/wiki-figures/crs/calc/composite.png" alt="Image">


For example, 
- $\sqrt{1 - x^2}$
- $g = x^2$, it's inside
- $f(t) = \sqrt{1 - t}$, it's outsize


### Inverse
For $f$ its inverse is $f^{-1}$
- $x = f^{-1}(x)$  if $f(f^{-1}(x)) = x$
- $f^{-1}(\cdot)$ is a function that "undoes" $f(\cdot)$



## Single Variable Functions
That's the simplest type of functions: they have one input and one output

### Important Function Classes
- [Polynomial Functions](Polynomial_Functions): $P(x) = C_0 + C_1 x + \ ... \ + C_n x^n = \sum_{k=0}^n C_k x^k$, $n$ is degree of $P(\cdot)$
- Rational Functions: $\cfrac{P(x)}{Q(x)}$, s.t. $Q(x) \ne 0$. e.g. $\cfrac{3x - 1}{x^2 - x - 6}$
- [Trigonometric Functions](Trigonometric_Functions): $\sin x$, $\cos x$, $\tan x$, etc
- [Exponential Function](Exponential_Function) and Logarithm

### [Continuous Functions](Continuous_Functions)
- Functions are [continuous](Continuous_Functions) is their [Limits](Limits) always exist
- otherwise functions are discontinuous 
- these are important functions in Calculus


## Multi Variable Functions
These functions are more complex:
- they can have multiple inputs and multiple outputs
- <img src="/assets/images/wiki-figures/crs/calc/function-multi.png" alt="Image">

## [Function Spaces](Function_Spaces)
Functions, like Vectors, can form [Vector Spaces](Vector_Spaces)
- they are called [Function Spaces](Function_Spaces) for functions


{% include linear-algebra-explorer.html title="Function Composition Explorer" example="g(x) = x² and f(t) = √(1 − t)" %}

## Applications
- a model is a function: inputs $\mathbf x$ in, prediction $f(\mathbf x)$ out
- loss function: parameters in, one number out, this number is minimized in training
- activation functions (sigmoid, ReLU): single variable functions, applied to each unit

## See Also
- [Function Spaces](Function_Spaces)
- [Vector Spaces](Vector_Spaces)
- [Orthogonal Functions](Orthogonal_Functions)
- [Dot Product](Dot_Product)

## Sources
- [Calculus: Single Variable (coursera)](Calculus__Single_Variable_%28coursera%29)
