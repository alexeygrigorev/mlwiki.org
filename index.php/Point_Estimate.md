---
layout: default
permalink: /Point_Estimate
tags:
- statistics
title: Point Estimate
last_updated: 2026-09-23
---
### Points Estimates
An estimate is a point estimate when we use only one certain value to describe what we think about the whole population [link](https://en.wikipedia.org/wiki/Point_estimation)


### Examples
- $\bar{x}$ - sample mean, $\mu$ - population mean, $\bar{x}$ estimates $\mu$
- $\hat{p}$ - estimate of proportion, $p$ - true proportion
- $s$ - sample Standard Deviation, $\sigma$ - std of population
- etc

Point estimates are not necessarily good, but they tend to become better as we collect more data


### Standard Error
[Standard Error](Standard_Error) - a measure of uncertainty associated with this point estimate


### Confidence Intervals
A point estimate - is a single plausible value for a parameter 
- but one point is rarely enough - we'd like to have a range of plausible values 
- so we typically use [Confidence Intervals](Confidence_Intervals)


## See Also
- Confidence Intervals
- [Sampling Distribution](Sampling_Distribution)

## Properties

- one number, and no statement about its own accuracy. that is why the standard error / a confidence interval usually goes with it
- unbiased estimator: expected value of the estimator = the parameter
- two unbiased estimators? take the one with smaller variance: its values sit closer to the parameter

## Applications

- poll: sample proportion as the estimate of the population proportion
- experiment: sample mean as the estimate of the average treatment effect
- forecast: plug the estimate in, e.g. expected demand next month


## Sources
- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)
- http://onlinestatbook.com/2/glossary/point_estimate.html
- http://en.wikibooks.org/wiki/Statistics/Point_Estimates
<div class="mlwiki-newsletter">
  <h2>DataTalks.Club Weekly</h2>
  <p>This page covers one concept. Our courses and events go deeper into it. Every Monday we send the week's free ML and AI courses, live workshops, new articles and podcast episodes to 155,000+ subscribers. Subscribe here, unsubscribe at any time.</p>
  <form class="mlwiki-newsletter-form" data-mlwiki-newsletter-form method="post" action="https://relay.datatalks.club/api/public/lists/dtc-newsletter/subscribe">
    <input type="email" name="email" required placeholder="you@example.com" autocomplete="email" aria-label="Email">
    <input type="text" name="company" tabindex="-1" autocomplete="off" class="mlwiki-newsletter-hp" aria-hidden="true">
    <button type="submit">Subscribe</button>
  </form>
  <p class="mlwiki-newsletter-status" data-mlwiki-newsletter-status role="status" hidden></p>
</div>
<script src="{{ '/assets/js/newsletter-signup.js' | relative_url }}" defer></script>
