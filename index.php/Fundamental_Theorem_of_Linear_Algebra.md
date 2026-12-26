---
layout: default
permalink: /Fundamental_Theorem_of_Linear_Algebra
tags:
- linear-algebra
title: Fundamental Theorem of Linear Algebra
---

## Fundamental Theorem of Linear Algebra

<a href="http://www-math.mit.edu/~gs/">![](/assets/images/habrastorage/a2b4d7a131ab4a58a4b3dcae1b0a930a.jpg)</a>

This is a series of articles devoted to Gilbert Strang's Paper "The fundamental theorem of linear algebra." published by American Mathematical Monthly in 1993 ([pdf](http://www.engineering.iastate.edu/~julied/classes/CE570/Notes/strangpaper.pdf)).


The paper describes the "Strang's diagram", a diagram that shows
actions of $A$, an $m \times n$ matrix, as linear transformations
from the space $\mathbb R^m$ to $\mathbb R^n$. The diagram helps to
understand the fundamental concepts of Linear Algebra in terms of the
four subspaces by visually illustrating the actions of $A$ on all
these subspaces.

In this series of blog posts we will work through the paper and will try to understand it.

![](http://alexeygrigorev.com/projects/imsem-ws14-lina/img-svg/diagram1.svg)

There are 4 parts of the Fundamental theorem of Linear Algebra:

1. The dimensions of the subspaces;
2. The orthogonality of the subspaces;
3. The basis vectors are orthogonal;
4. The matrix with respect to these bases is orthogonal.

And there are four blog posts based on materials from the paper:

1. [The Four Fundamental Subspaces](http://www.itshared.org/2015/04/the-four-fundamental-subspaces.html) (theorem parts 1 and 2)
2. [The Least Squares: Projection onto Subspaces](Projection_onto_Subspaces) (theorem parts 1 and 2)
3. [Singular Value Decomposition](Singular_Value_Decomposition) (theorem parts 3 and 4)
4. Pseudoinverse (theorem parts 3 and 4)

Acknowledgments 
--------------

This series of blog posts is based on the report I wrote for the "Hot Topics in Information Management" course taught by Sebastian Schelter, Asterios Katsifodimos and my course adviser Moritz Schubotz at TU Berlin in the winter semester of 2014-2015. You can access the pdf file of my report at [http://alexeygrigorev.com/projects/imsem-ws14-lina/imsem.pdf](http://alexeygrigorev.com/projects/imsem-ws14-lina/imsem.pdf).

The course is a part of the IT4BI program I participate it, and if you would like to learn more about this program, you can check posts tagged with ["IT4BI"](http://www.itshared.org/search/label/IT4BI) on this website. For detailed description of classes we took at TU Berlin, see the post ["IT4BI: Distributed and Large-Scale Business Intelligence"](http://www.itshared.org/2015/01/it4bi-distributed-and-large-scale.html).

## Properties
Suppose we have an $m \times n$ matrix of rank $r$

- $\text{dim } C(A) = r$, there are $r$ pivot columns
- $\text{dim } C(A^T) = r = \text{dim } C(A)$, there are $r$ pivot rows - the same dim as for Column Space
- $\text{dim } N(A) = n - r$ - the number of free variables
- $\text{dim } N(A^T) = m - r$
- Nullspace of $A$ is orthogonal to the row space: $N(A) \; \bot \; C(A^T)$
- Left nullspace of $A$ is orthogonal to the column space: $N(A^T) \; \bot \; C(A)$



{% include linear-algebra-explorer.html title="Rank and Subspace Dimensions" example="the page’s m × n, rank-r formulation and Strang diagram" %}

## See Also
- [Four Fundamental Subspaces](Four_Fundamental_Subspaces)
- [Column Space](Column_Space)
- [Nullspace](Nullspace)
- [Row Space](Row_Space)

Sources
----------

- Strang, Gilbert. "The fundamental theorem of linear algebra." American Mathematical Monthly (1993): 848-855. ([pdf](http://www.engineering.iastate.edu/~julied/classes/CE570/Notes/strangpaper.pdf))
- Strang, Gilbert. "The Four Fundamental Subspaces: 4 Lines." ([pdf](http://web.mit.edu/~linalg/webpage/Essays/newpaper_ver3.pdf))
- Strang, Gilbert. Linear Algebra and Its Applications. Brooks Cole, 1988. 
- Strang, Gilbert. [Linear Algebra course](http://ocw.mit.edu/courses/mathematics/18-06-linear-algebra-spring-2010/index.htm) at MIT OpenCourseWare

Also you can see our post ["Best Time to Learn Linear Algebra is Now!"](http://www.itshared.org/2015/02/best-time-to-learn-linear-algebra-is-now.html) for other good Linear Algebra resources.
