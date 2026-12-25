---
layout: default
permalink: /Mean
tags:
- statistics
title: Mean
---

## Mean
- [Median](Summary_Statistics) is a measure of the center. 
- But there is another measure - [Mean](Mean) or average value
: $\text{mean} = \cfrac{1}{n} \sum x_i$
: Where $n$ - number of data values, and $x_i$ - each data value.

Robustness
- Mean is not *robust* (susceptibile to [outliers](Outliers)), but median is. 
- *10% trimmed mean* - mean calculated from 10% to 90% of our data, more robust to extreme values

10% trimmed mean in R
<pre class="brush: r">
mean(..., trim=0.1)
</pre>

## Worked Example

4, 8, 15, 16, 23, 42
- sum = 108, n = 6
- mean = 108 / 6 = 18

18 is not in the data. ok: the mean does not have to be an observed value.

## Properties

- every value counts: change one -> the mean changes
- sum of (x_i - mean) over all i = 0
- not robust (see above): one huge value pulls it up

## Applications

- average score / price / measurement, values roughly symmetric
- expected value, variance: both built from means
- group comparison: average revenue per user etc.

## See Also

- [Summary Statistics](Summary_Statistics)
- [Expected Value](Expected_Value)
- [Variance](Variance)
- [Outliers](Outliers)
