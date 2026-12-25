---
layout: default
permalink: /Method_of_Least_Squares
tags:
- regression
- statistics
title: Method of Least Squares
last_updated: 2026-09-23
---
## Method of Least Squares
- least squares: choose the parameters that minimize the sum of squared differences between the observed values and the model values
- the name is the objective: the squares of the differences, added up and made as small as possible

| | |
| --- | --- |
| **Definition** | A fitting method that chooses the parameters minimizing the sum of squared differences between the observed values and the model values |
| **Objective** | $\min \sum_{i=1}^{n} (y_i - \hat{y}_i)^2$ |
| **Linear case** | The solution solves the [normal equations](Normal_Equation) $X^T X \mathbf{b} = X^T \mathbf{y}$ |

### [Linear Regression](Linear_Regression)
- Suppose we want to fit a [regression line](Linear_Regression) to our data
- We want to find the slope and intercept parameters 
- And we want to find the best fit 


[Optimization](Optimization)
- To do that we minimize the sum of squares for differences:
- $\text{ss} = \sum_{i = 1}^{n} (y_i - b_0 - b_1 x_i)^2 $
- We want to make $\text{ss}$ as small as possible 


We need to use calculus to do that
- we find partial derivatives to find the critical (minimal in our case) value 
- $\cfrac{\partial \text{ss}}{\partial b_0} = \cfrac{\partial \text{ss}}{\partial b_1} = 0$


So after calculating that we get:
- $b_0 = \cfrac{1}{n} (\sum y_i - b_0 \sum x_i)$ for intercept
- $b_1 = \cfrac{n \sum x_i y_i - \sum x_i \sum y_i }{n \sum x_i^2 - (\sum x_i)^2}$ for slope

These values minimize the sum of square differences 

## Variants
- ordinary least squares: the typical case above - all residuals count the same, the solution is obtained via minimizing the squared error
- weighted least squares: residual $i$ gets weight $w_i$: minimize $\sum w_i (y_i - \hat y_i)^2$
- total least squares: errors in $x$ as well as in $y$: minimize the squared perpendicular distances to the fitted line

## See Also

- [Linear Regression](Linear_Regression)
- [OLS Regression](OLS_Regression)
- [Normal Equation](Normal_Equation)
- [Projection onto Subspaces](Projection_onto_Subspaces)

## Sources
- [Statistics: Making Sense of Data (coursera)](Statistics__Making_Sense_of_Data_%28coursera%29)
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
