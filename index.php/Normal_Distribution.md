---
layout: default
permalink: /Normal_Distribution
tags:
- distributions
- probability
- r
title: Normal Distribution
---
## Normal Distribution
This is a continuous Symmetric, unimodal bell-shaped [Distribution](Distribution) 
- it has two parameters: mean $\mu$ and std $\sigma$, denoted as $N(\mu, \sigma)$
- Standard Normal Distribution is $N(\mu = 0, \sigma = 1)$



### [Probability Density Function](Probability_Density_Function)
$f(x) = \cfrac{1}{\sigma \sqrt{2\pi}} e^{-\cfrac{(x - \mu)^2}{2\sigma^2}}$
```
x = seq(from=-3, to=3, length=15)
normalDensity = dnorm(x, mean=0, sd=1)
r = round(normalDensity, 2)
bp = barplot(r)
xspline(x=bp, y=r, lwd=2, shape=1, border="blue")
text(x=bp, y=r+0.03, labels=as.character(r), xpd=TRUE, cex=0.7)
```
Code [[link](https://stat.ethz.ch/pipermail/r-help/2003-November/041967.html)(http://stackoverflow.com/a/14264451/861423])

<img src="http://habrastorage.org/files/226/4f4/847/2264f48471de4f249b0db00035fd3261.png" alt="Image">


{% include distribution-calculator.html type="normal" title="Normal Distribution Calculator" defaults='{"mean":1500,"sd":300,"x":1800}' %}


## Z-score
### 68-95-99.7 rule
Also referred as the "rule of 3 sigmas" 
- most of the data lay within 3 $\sigma$s from $\mu$
- <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/b/openintrostat/normal-3-sigmas.png" alt="Image">


### $Z$-score
$Z$-score of an observation is the number of standard deviations for the mean
- 1 sdt above - $z = +1$
- 1.5 std below - $z = -1.5$
- $z = \cfrac{x - \mu}{\sigma}$


we can use $z$-scores to identify unusual observations 
- $x_1$ is more unusual than $x_2$ if $|  z_1 | > | z_2 |$

### $Z$-standardization
- so $Z$-scores are used to standardize the observations 
- in effect, it normalizes any normal distribution $N(\mu, \sigma$) to $N(0, 1)$
- see [Normalization](Normalization)


### Percentile
Example:
- Scores of SAT takers are distributed normally
- parameters: $\mu = 1500, \sigma = 300$
- Ann earned 1800 on SAT,
- so Ann's $z = 1$


Ann's *percentile* - percent of people who earned lower SAT score 
- <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/b/openintrostat/normal-ex-percentile.png" alt="Image">
- shaded - individuals who scored below Ann
- so knowing the $z$-score we can calculate the percentile 
  - Ann is the 84th percentile of SAT takers 
- and vise-versa: we can also find $z$-score for given percentile 


Example 2
- Shannon is a randomly selected SAT-taker.
- What's the [probability](Probability) that she'll score 1630 or more? 
- Can find the $z$-score for that - it's $z = \cfrac{x - \mu}{\sigma} = 0.43$
- so we calculate the percentiles
  - probability of getting below $z=0.43$ is 2/3
  - so probability of getting above $z=0.43$ is 1 - 2/3 = 1/3


Always draw the bell shape first and then shade the area of interest 


### $Z$-scores for [Inferential Statistics](Inferential_Statistics)
it may be useful for
- calculating [Confidence Intervals](Confidence_Intervals), e.g. [Confidence Intervals for Means](Confidence_Intervals_for_Means) or [Binomial Proportion Confidence Intervals](Binomial_Proportion_Confidence_Intervals)
- doing [Hypothesis Testing](Hypothesis_Testing), e.g. 


## Normal Approximation
Many processes can be approximated well by normal distribution 
- e.g. SAT, height of USA males, etc

But need to check if it's reasonable to use the normal approximation 

2 visual methods for checking the assumption of normality 
1. simple [histogram](Histogram) + best fit of normal shape
  - <img src="http://habrastorage.org/files/dd4/cda/bcd/dd4cdabcdf864de594a2d46d760ee067.png" alt="Image">
1. [Q-Q Plot](Q-Q_Plot) (or Normal Probability Plot)
  - <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/b/openintrostat/normal-prob-plot-ex.png" alt="Image">


Code to produce the first figure:

```
load(url("http://www.openintro.org/stat/data/bdims.RData"))
fdims = subset(bdims, bdims$sex == 0)
hist(fdims$hgt, probability=TRUE, ylim=c(0, 0.07))
x = 140:190
y = dnorm(x=x, mean=mean(fdims$hgt), sd=sd(fdims$hgt))
lines(x=x, y=y, col="blue")
```


Code to produce  Q-Q Plots

```
qqnorm(fdims$hgt, col="orange", pch=19)
qqline(fdims$hgt, lwd=2)
```


## Cumulative Distribution Function
$F(x) = P(X \leqslant x) = \Phi\left(\cfrac{x - \mu}{\sigma}\right)$
- $\Phi$ - CDF of $N(0, 1)$
- closed form: none - tables, software

$X \sim N(100, 15)$:
- $P(X \leqslant 130) = \Phi(2) \approx 0.977$
- $P(X \leqslant 85) = \Phi(-1) \approx 0.159$


## Moments
- $\mathbb{E}[X] = \mu$
- $\text{Var}(X) = \sigma^2$, so the standard deviation is $\sigma$
- mean, median and mode are all equal to $\mu$
- skewness is $0$ and excess kurtosis is $0$


## Relations
- $aX + b \sim N(a\mu + b, a^2\sigma^2)$ for $X \sim N(\mu, \sigma^2)$
- sum of independent normals is normal:
  - $X \sim N(\mu_1, \sigma_1^2)$, $Y \sim N(\mu_2, \sigma_2^2)$, independent
  - $X + Y \sim N(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)$
- $Z \sim N(0, 1) \Rightarrow Z^2 \sim$ [Chi-Squared Distribution](Chi-Squared_Distribution) with 1 degree of freedom
- $X \sim N(\mu, \sigma^2) \Rightarrow e^X \sim$ [Log-Normal Distribution](Log-Normal_Distribution)
- sums and means of many independent variables $\approx$ normal - [Central Limit Theorem](Central_Limit_Theorem)


## See Also
- [Log-Normal Distribution](Log-Normal_Distribution)
- [Multivariate Normal Distribution](Multivariate_Normal_Distribution)
- [Rayleigh Distribution](Rayleigh_Distribution)
- [Inverse Gaussian Distribution](Inverse_Gaussian_Distribution)
- [Logistic Distribution](Logistic_Distribution)

## Sources
- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)
- [Statistics: Making Sense of Data (coursera)](Statistics__Making_Sense_of_Data_%28coursera%29)
