---
layout: default
permalink: /Orthogonal_Functions
tags:
- calculus
- linear-algebra
title: Orthogonal Functions
---

## Orthogonal Functions
Two functions $f$ and $g$ are orthogonal if their [inner product](Dot_Product) is 0
- how do we define inner product for functions?
- the same way we do for vectors

- Vectors: $\langle \mathbf v, \mathbf w \rangle = \mathbf v^T \mathbf w = v_1 w_1 + \ ... \ + v_n w_n$ (see [Vector Orthogonality](Vector_Orthogonality))
- Functions? $\langle f, g \rangle = \int\limits_{-\infty}^{\infty} f(x) \, g(x) \, dx$
- functions are not just $n$ points like vectors, but they are the entire continuum 
- this is an inner product for functions: we multiply the values for every $x$ and sum them using integral 
- this is a [vector space](Vector_Spaces), but "vectors" are functions: they have inner product with $\int$ instead of $\sum$, and they also have [orthogonality](Orthogonality)


## Worked Example
Take $f(x) = \sin x$ and $g(x) = \cos x$ on $[0, 2\pi]$
- $\langle f, g \rangle = \int\limits_0^{2\pi} \sin x \, \cos x \, dx = \Big[ 0.5 (\sin x)^2 \Big]_0^{2\pi} = 0 - 0 = 0$
- so $\sin x$ and $\cos x$ are orthogonal

Take $f(x) = \sin x$ and $h(x) = \sin 2x$ on the same interval
- $\langle f, h \rangle = \int\limits_0^{2\pi} \sin x \, \sin 2x \, dx = 0$
- so $\sin x$ and $\sin 2x$ are orthogonal as well


{% include linear-algebra-explorer.html title="Function Orthogonality Explorer" example="the sine and cosine inner products on [0, 2π]" %}

## Applications
Goal: to expand a function $f(x)$
- i.e. write it as a linear combination
- $f(x) = a_0 + a_1 \cos x + b_1 \sin x + a_2 \cos 2x + b_2 \sin 2x + \ ...$


## See Also
- [Fourier Transformation](Fourier_Transformation)
- [Orthogonality](Orthogonality)
- [Vector Spaces](Vector_Spaces)
- [Dot Product](Dot_Product)


## Sources
- [Linear Algebra MIT 18.06 (OCW)](Linear_Algebra_MIT_18.06_%28OCW%29)
