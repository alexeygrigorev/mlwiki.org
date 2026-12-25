---
layout: default
permalink: /Benford_Law
tags:
- probability
- probability-distributions
title: Benford's Law
last_updated: 2026-12-25
---
## Benford's Law

| | |
| --- | --- |
| **Definition** | The distribution of the leading (first) digit of numbers in many real data sets: small digits appear more often than large ones |
| **Parameters** | none; stated for base 10, and it holds for any base $b \geqslant 2$ |
| **Support** | $d \in \{1, 2, \dots, 9\}$ |
| **PMF** | $P(D = d) = \log_{10} \left( 1 + \dfrac{1}{d} \right)$ |
| **Mean** | $E[D] = \sum_{d=1}^{9} d \cdot P(D = d) \approx 3.441$ |
| **Variance** | $\text{Var}(D) \approx 6.057$ |

- discrete distribution on the digits $1, \dots, 9$; the digit 0 never leads
- the digit 1 leads about 30% of the time, the digit 9 less than 5%
- it applies to data that span several orders of magnitude

Benford's law is an observation about the first digits of numbers in many real data sets: the digits are not uniform. The digit 1 is the first digit about 30% of the time, and the larger the digit, the less often it leads. Simon Newcomb noticed it in 1881 from the worn pages of logarithm tables, and Frank Benford collected data for it in 1938. Population sizes, prices, street addresses and physical constants follow it approximately.

Probability mass function:
- $P(D = d) = \log_{10} \left( 1 + \dfrac{1}{d} \right) = \log_{10}(d + 1) - \log_{10}(d)$ for $d = 1, \dots, 9$
- the probabilities sum to $\log_{10}(10) - \log_{10}(1) = 1$
- the law holds when the logarithms of the numbers are spread evenly: the digit $d$ leads exactly when $\log_{10}$ of the number falls into an interval of length $\log_{10} \left( 1 + \dfrac{1}{d} \right)$

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- $F(d) = P(D \leqslant d) = \sum_{i=1}^{d} \log_{10} \left( 1 + \dfrac{1}{i} \right) = \log_{10}(d + 1)$
- for example, $F(2) = \log_{10}(3) \approx 0.477$: almost half of the numbers start with 1 or 2

### Moments
- $E[D] = \sum_{d=1}^{9} d \cdot P(D = d) \approx 3.441$
- $\text{Var}(D) = \sum_{d=1}^{9} d^2 \cdot P(D = d) - E[D]^2 \approx 6.057$
- for comparison, a uniform digit would have mean 5: the Benford mean is much smaller, because small digits are more likely

Compute $P(1)$ step by step:
- $P(d) = \log_{10}\left(1 + \dfrac{1}{d}\right)$
- for $d = 1$: $P(1) = \log_{10} 2 \approx 0.301$
- the digit $1$ leads about 6.6 times more often than the digit $9$: $0.301$ against $0.046$

<!-- calculator pending component: type=benford is not yet in the distribution-calculator component; the slot is here, after Moments -->

### Example
The full distribution of the first digit:

| $d$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $P(D = d)$ | 0.301 | 0.176 | 0.125 | 0.097 | 0.079 | 0.067 | 0.058 | 0.051 | 0.046 |

So out of 1000 numbers that follow the law, about 301 start with 1 and only about 46 start with 9. This is why the law is used to check accounting and other reported data: invented numbers usually have first digits that are too uniform, and the mismatch is visible.

## Relations
- it follows when the mantissa of $\log_{10}$ of the numbers is uniform on $[0, 1)$
- it is scale invariant: changing the units (dollars to euros, meters to feet) does not change the distribution of the first digits
- like the [Zipf Distribution](Zipf_Distribution), it is a logarithmic law: equal steps on a log scale, not on the original scale

## See Also
- [Zipf Distribution](Zipf_Distribution)
- [random variable](Random_Variable)
- [Cumulative Distribution Function](Cumulative_Distribution_Function)
