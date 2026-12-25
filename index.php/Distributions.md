---
layout: default
permalink: /Distributions
tags:
- distributions
- r
- statistics
title: Distributions
---
## The Shape of Data
*Distribution* - the pattern of values in the data, showing their frequency of occurrence relative to each other. 


## [Plots](Plots)
There are some plots that can be useful for showing the distribution of data

### [Histogram](Histogram)s
*[Histogram](Histogram)* is useful to show distribution of data
- Bins: the intervals used in a histogram. The data must be separated into mutually exclusive and exhaustive bins
- Cutpoints: the values that define the beginning and the end of the bins
- Frequency: the count of the number of the data values in each bin
- The peaks in the distribution are called *modes*

We can group distributions according to the number of modes they have:
- *unimodal* - a distribution with one mode
- *bimodal* - with 2 peaks
- *multimodal* - more than 2 peaks

In R:
```
hist(..., breaks=10, ...) // histogram
```


### [Density Plot](Density_Plot)s
Like a histogram, but smoothed

<img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/crs/da/density-hist.png" alt="Image">

## Types
There are many distributions:
- Uniform Distribution - equally spread without any mode
Named distributions with their own pages:
- [Poisson Distribution](Poisson_Distribution)
- [Uniform Distribution](Uniform_Distribution)
- [Gamma Distribution](Gamma_Distribution)
- [Log-Normal Distribution](Log-Normal_Distribution)
- [Beta Distribution](Beta_Distribution)
- [Weibull Distribution](Weibull_Distribution)
- [Pareto Distribution](Pareto_Distribution)
- [Multivariate Normal Distribution](Multivariate_Normal_Distribution)
- [Dirichlet Distribution](Dirichlet_Distribution)
- [F Distribution](F_Distribution)
- [Cauchy Distribution](Cauchy_Distribution)
- [Laplace Distribution](Laplace_Distribution)
- [Gumbel Distribution](Gumbel_Distribution)
- [Rayleigh Distribution](Rayleigh_Distribution)
- [Triangular Distribution](Triangular_Distribution)
- [Logistic Distribution](Logistic_Distribution)
- [Zipf Distribution](Zipf_Distribution)
- [Erlang Distribution](Erlang_Distribution)
- [Inverse Gaussian Distribution](Inverse_Gaussian_Distribution)
- [Categorical Distribution](Categorical_Distribution)
- [Wishart Distribution](Wishart_Distribution)
- [Beta-Binomial Distribution](Beta-Binomial_Distribution)
- [Benford's Law](Benford_Law)
- symmetric
  - the mean, median, and mode are all approximately the same.
  - <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/dist-symmetric.png" alt="Image">
- assymetric
  - <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/dist-asymetric.png" alt="Image">
- left-skewed
  - the longer tail on the left side
  - the mode is larger than the median which is larger than the mean
- right-skewed
  - the longer tail on the right side
  - the mode is less than the median which is less the mean
  - <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/dist-left-right.png" alt="Image">
- with gap
  - <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/dist-gap.png" alt="Image">

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
For any distribution, the [cumulative distribution function](Cumulative_Distribution_Function) collects the probability up to a value $x$:
- $F(x) = P(X \leqslant x)$ - the sum of the probability mass function, or the area under the density function, up to $x$
- see [Distribution Function](Distribution_Function) for the definition and properties, and the page of each distribution below for its own $F(x)$

{% include distribution-calculator.html type="selector" default_type="binomial" title="Distribution Calculator" defaults='{"n":10,"p":0.5,"x":3}' %}

## Relations
Distributions are related to each other by special cases, limits and transformations, and these relations are listed on the page of each distribution:
- e.g. the [Binomial Distribution](Binomial_Distribution) is the distribution of the sum of independent [Bernoulli Distribution](Bernoulli_Distribution) trials
- and the [Geometric Distribution](Geometric_Distribution) is a special case of the [Negative Binomial Distribution](Negative_Binomial_Distribution)

## See Also
- :Category:Distributions

## Sources
- [Statistics: Making Sense of Data (coursera)](Statistics__Making_Sense_of_Data_%28coursera%29)
