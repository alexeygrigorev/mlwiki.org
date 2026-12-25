---
layout: default
permalink: /Sampling_Distribution
tags:
- probability
- statistics
title: Sampling Distribution
---

| | |
| --- | --- |
| **Definition** | The probability distribution of a statistic, such as the sample mean or the sample proportion $\hat{p}$, over repeated samples of the same size from a population |
| **Example** | The distribution of $\hat{p}$ over repeated series of 10 coin flips, as in the estimation example below |
| **Spread** | Measured by the standard error of the statistic |


## Estimation
Our goal is to be able to estimate theoretical parameters with a data sample. 

Example:
- we want to estimate the [probability](Probability) of getting heads in coin flipping [experiment](Experiments)
- flip a coin 10 times, 
- count number of heads 

Experiment:
- Our parameter of interest is $p = p(\text{heads})$
- Data: result of 10 coin flips
- $\hat{p}$ - estimate of $p$
  $\hat{p} = \cfrac{\text{# of heads}}{\text{total # of flips}}$
  i.e. $\hat{p}$ is calculated from data


## Sampling Distribution
- if we repeat over and over again, each time we will probably have different estimates of $\hat{p}$
- so there is a *variability* in the estimate
- this is called *[sampling](Sampling) variability*, and it occurs because of the randomness in our data


The probability [distribution](Distributions) of all the possible values of an estimator is it's *sampling distribution*.

## [Cumulative Distribution Function](Cumulative_Distribution_Function)
- the [cumulative distribution function](Cumulative_Distribution_Function) of a sampling distribution gives the probability that the estimate does not exceed a value: $F(t) = P(\hat\theta \leqslant t)$
- it is what standard errors and [confidence intervals](Confidence_Intervals) are computed from: e.g. for a sample proportion it is the rescaled cumulative function of the [Binomial Distribution](Binomial_Distribution)

### Unbiased estimation
In our coin flipping example
- a flip follows the [Bernoulli Distribution](Bernoulli_Distribution) with $p = 1/2$
  $X \sim \text{Bernoulli}(0.5)$
- and $E(X) = 0.5$


For the entire experiment:
- 10 coin flips = 10 Bernoulli [experiments](Statistical_Experiment) with outcomes $X_1, ..., X_{10}$
- so, $\hat{p} = \cfrac{X_1 + ... + X_{10}}{10} = \bar{X}$
- thus, $E(\hat{p}) = p$ since $E(X_i) = p$ and $E(\bar{X}) = \cfrac{10 p}{10}  = p$
- and $\hat{p}$ is called *unbiased estimator*


A statistic used to estimate a parameter is *unbiased* if the [expected value](Expected_Value) of its sampling distribution is equal to the value of the parameter being estimated


### Variance estimation
- For one observation $X \sim \text{Bernoulli}(p)$, [variance](Variance) $\text{Var}(X)$ is:
  $\text{Var}(X) = \sum_{x} (x - E(X))^2 p(X) = (1 - p)^2 p + (0 - p)^2 (1 - p) = p - p^2 = p(1 - p)$
- For $n$ observations $X_1, ..., X_{n}$ with $\hat{p} = E(X)$
  since $\text{Var}(\bar{X}) = \cfrac{\sum X_i}{n}$,
  $\text{Var}(\hat{p}) = \cfrac{p(1 - p)}{n}$ and $\text{sd}(\hat{p}) = \sqrt{\cfrac{p(1-p)}{n}}$,
So we get more and more precise answers over time 


And by the [Central Limit Theorem](Central_Limit_Theorem), for large $n$ the sampling distribution is approximately 

$N\left(p, \cfrac{p(1-p)}{n}\right)$


{% include distribution-calculator.html type="sampleMean" title="Sampling Distribution Calculator" defaults='{"mean":0.5,"sd":0.5,"n":10,"x":0.6}' %}

## Theoretical World Model
In the [Normal Distribution](Normal_Distribution) we have  $N(\mu, \sigma^2)$, and we're interested in $\mu$
- Say we have $n$ data values $X_1, ..., X_n$ from independent observations 
- Estimator of $\mu$ is $\bar{X} = \cfrac{X_1 + ... + X_n}{n}$
- So $E(\bar{X}) = \mu$, and $\bar{X}$ - unbiased estimator of $\mu$
- Variance of $\bar{X}$ is $\text{Var}(\bar{X}) = \cfrac{\sigma^2}{n}$ and $\text{sd}(\bar{X}) = \cfrac{\sigma}{\sqrt{n}}$
- And by the Central Limit Theorem we have $\bar{X} \sim N(\mu, \cfrac{\sigma^2}{n})$


So, 
- distribution of $\hat{p} \sim N\left(p, \cfrac{p(1-p)}{n}\right)$
- distribution of $\bar{X} \sim N\left(\mu, \cfrac{\sigma^2}{n}\right)$


For data, unbiased variance is 
- $\text{Var}(X) = \cfrac{1}{n-1} \sum (X_i - \bar{X})^2$ (unbiased)
- not $\text{Var}(X) = \cfrac{1}{n} \sum (X_i - \bar{X})^2$ (biased)

## Relations
- it is a distribution like any other - of the estimator instead of the data: e.g. the sampling distribution of a sample proportion is the rescaled [Binomial Distribution](Binomial_Distribution)
- by the [Central Limit Theorem](Central_Limit_Theorem), the sampling distribution of the sample mean approaches the [Normal Distribution](Normal_Distribution) as the sample size grows, whatever the distribution of the data

## Sources
- [Statistics: Making Sense of Data (coursera)](Statistics__Making_Sense_of_Data_%28coursera%29)
