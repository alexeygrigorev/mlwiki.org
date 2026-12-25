---
layout: default
permalink: /Big_O
tags:
- algorithms
title: Big O
---
## Big O
- $T(n) = O(f(n))$
- if there exists a constant c, such that
- $T(n) \leqslant c \cdot f(n)$ for all $n \geqslant n_0$
- i.e. $T(n)$ is bound above $c \cdot f(n)$


## Big Omega
- $T(n) = \Omega(f(n))$
- if $T(n) \geqslant c \cdot f(n)$ for all $n \geqslant n_0$ for any c


## Theta
- $T(n) = \Theta(f(n))$
- if $T(n) = O(f(n))$ and $T(n) = \Omega(f(n))$
- ("sandwich" between $O$ and $\Omega$)


## Links
- [Plain English explanation of Big O (stackoverflow)](http://stackoverflow.com/questions/487258/plain-english-explanation-of-big-o)

## Worked example
show that $T(n) = 3n^2 + 5n$ is $O(n^2)$

take $c = 4$, $n_0 = 5$. for all $n \geqslant 5$:
- $5n \leqslant n^2$ (because $n \geqslant 5$)
- so $3n^2 + 5n \leqslant 3n^2 + n^2 = 4n^2 = c \cdot n^2$

the bound holds for all $n \geqslant n_0$ with this $c$, so $T(n) = O(n^2)$ by the definition above

## See also
- [Divide and Conquer](Divide_and_Conquer)
- [Orders of Growth](Orders_of_Growth)
- [Graphs](Graphs)

## Sources
- [Algorithms Design and Analysis Part 1 (coursera)](Algorithms_Design_and_Analysis_Part_1_%28coursera%29)
