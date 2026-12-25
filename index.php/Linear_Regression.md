---
layout: default
permalink: /Linear_Regression
tags:
- machine-learning
- r
- statistics
title: Linear Regression
---
## Regression
*Linear regression* models the relationship between a dependent variable $Y$ and an independent variable $X$ with a line
- the line is the one that minimizes the sum of squared residuals - the [method of least squares](Method_of_Least_Squares)
- for one variable:
  - $b_1 = \cfrac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}$
  - $b_0 = \bar{y} - b_1 \bar{x}$

How to understand the linear relationship between data? 
- dependent (response) variable - $Y$
- independent (explanatory) variable or predictor - $X$

To what extent $X$ can help us to predict $Y$? 


### Regression Line
The line has the followoing form: 
- $y = b_0 + b_1 \cdot x$
- $b_0$ - intercept
- $b_1$ - slope 

Suppose we have $n$ observations
- for $i$th observation we have $y_i = b_0 + b_1 x_i$
- and difference $y_i - b_0 - b_1 x_i$ is called *residual* 
- We'd like to make these differences for all $i$ as small as possible


### Method of Least Squares
<!-- Main: Method of Least Squares -->
To find the slope and the intercept parameters we may use the [method of least squares](Method_of_Least_Squares)

### Example
- data: $(1, 2), (2, 3), (3, 5), (4, 4), (5, 6)$
- $\bar{x} = 3$, $\bar{y} = 4$
- $b_1 = \cfrac{(-2)(-2) + (-1)(-1) + 0 \cdot 1 + 1 \cdot 0 + 2 \cdot 2}{4 + 1 + 0 + 1 + 4} = \cfrac{9}{10} = 0.9$
- $b_0 = 4 - 0.9 \cdot 3 = 1.3$
- the line is $y = 1.3 + 0.9 x$
- predictions: $2.2, 3.1, 4.0, 4.9, 5.8$
- residuals: $-0.2, -0.1, 1.0, -0.9, 0.2$


### Interpretation
- Suppose we have $b_0 = -23.3, b_1 = 0.41$
- It means that
  When $X$ increases by 1, $Y$ increases by 0.41
- $b_0$ value the regression would give if $X = 0$
  or how much we have to shift the line 


### Symmetry
Regression is not symmetric:
  regressing $X$ over $Y$ is not the same as regressing $Y$ over $X$


### Example
This is an example of best linear fit:

<img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/regression-line.png" alt="Image" />



## Correlation
For intercept we have:
- $b_0 = \cfrac{1}{n} (\sum y_i - b_1 \sum x_i) = \bar{y} - b_1 \bar{x}$

So the regression line takes the following form
- $b_0 + b_1 x_i = (\bar{y} - b_1 \bar{x}) + b_1 x_i = \bar{y} + b_1 (x_i - \bar{x})$

This means: 
- we start from mean of $y$
- and shift by how far we're from $\bar{x}$ multiplied by slope
- $(\bar{x}, \bar{y})$ is always on the line
 |
Let's manipulate it a bit the formula for the slope coefficient to get better understanding of what's going on
- $b_1 = \cfrac{n \sum x_i y_i - \sum x_i \sum y_i }{n \sum x_i^2 - (\sum x_i)^2} $ (divide top and bottom by $1/n^2$)
- $ = \cfrac{\frac{1}{n} \sum x_i y_i - \frac{1}{n} \sum x_i \cdot \frac{1}{n} \sum y_i}{\frac{1}{n} \sum x_i^2 - (\frac{1}{n} \sum x_i )^2 } $ 
- $= \cfrac{\frac{1}{n} \sum x_i y_i - \bar{x} \bar{y}}{\frac{1}{n} \sum x_i^2 - \bar{x}^2 } $
- $ = \cfrac{\frac{1}{n} (x_i - \bar{x})(y_i - \bar{y}) }{\frac{1}{n} \sum (x_i - \bar{x})^2 }$ (let's multiply top and bottom on $\sqrt{\sum (y_i - \bar{y}) }$)
- $ = \cfrac{(x_i - \bar{x})(y_i - \bar{y}) \cdot \sqrt{\sum (y_i - \bar{y})^2 } }{ \sqrt{\sum (x_i - \bar{x})^2 } \cdot \sqrt{\sum (x_i - \bar{x})^2 } \cdot \sqrt{\sum (y_i - \bar{y})^2 }} = R \cfrac{s_y}{s_x}$


So we get
  $b_1 = R \cfrac{s_y}{s_x}$

where
- $s_x = \sqrt{\cfrac{1}{n - 1} \sum (x_i - \bar{x})^2 }$ and
- $s_y = \sqrt{\cfrac{1}{n - 1} \sum (y_i - \bar{y})^2 }$
- $R = \cfrac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2 }}$ is the [*correlation coefficient*](Correlation)


## Residuals
*Residuals* is the difference between actual values and predicted values

$i$th residual is:
- $e_i = y_i - (b_0 + b_1 x_i) = y_i - b_0 - b_1 x_i $

### Residual Analysis
<!-- Main: Residual Analysis -->
[Residual Analysis](Residual_Analysis) - is a powerful mechanism for estimating how good a regression is
- It gives us $R^2$, called Coefficient of Determination, which is a measure of how much [variance](Variance) in the data was explained by our regression model


## Regression Inference
How much uncertainty is it there? Can we apply
- [Confidence Intervals](Confidence_Intervals)? 
- [Hypothesis testing](Statistical_Tests_of_Significance)? 


We have a formula for slope $b_1$ and, let  $\beta_1$ be the true value of slope
- How close $b_1$ to $\beta_1$?


There's the following fact: 
- $\cfrac{b_1 - \beta_1}{\text{SE}(b_1)} \sim t_{n - 2}$
- where $\text{SE}$ is *[standard error](Standard_Error)* 
- we loose one degree because we don't know the slope and the other because of the intercept 

And we calculate the standard error as
- $\text{SE}(b_1) = \cfrac{\sqrt{\sum e_i^2 }}{\sqrt{(n - 2) \sum (x_i - \bar{x})^2 } }$
- recall that $e_i = y_i - (b_0 + b_1 x_i)$


### Confidence Intervals
So a $(1 - \alpha)$ CI for $\beta_1$ is
  $b_1 \pm T_{\alpha/2, n-2} \cdot \text{SE}(b_1)$

Example 
- $Y$ = age difference
- $X$ = bmi
- $n = 400$
- $b_1 = 0.41$
- $\sum e_i^2 = 78132$
- $\sum(x_i - \bar{x})^2 = 8992$


We're interested to calculate 95% CI:
- $0.41 \pm 1.97 \cdot \cfrac{\sqrt{78131}}{\sqrt{398 \cdot 8992}} = 0.41 \pm 0.29 = [0.12, 0.70]$


### Hypothesis Testing
We may want to ask if there is any linear relationship.

So the following test gives an answer:
- $H_0: \beta_1 = 0, H_A: \beta_1 \neq 0$


For the example above we have
- $\cfrac{b_1 - \beta_1}{\text{SE}(b_1)} \sim t_{n - 2}$
- $b_1= 0.41, \text{SE}(b_1) = 0.148$

$p$-value (under $H_0$)
- $P( \mid b_1 - \beta_1 \mid \geqslant 0.41 ) = $
- $P \left( \left|  \cfrac{b_1 - \beta_1}{\text{SE}(b_1)} \right| \geqslant \cfrac{0.41}{\text{SE}(b_1)} \right) \approx$
- $P( \mid t_{398} \mid \geqslant 2.77 ) \approx 0.0059$
Quite small, so we reject the $H_0$ and conclude that $\beta_1 \neq 0$, i.e. there is some linear relationship.


## Limitations
- linear
- fails to predict other kinds of relationships (quadratic etc)
- not robust to [outliers](Outliers) (just one outlier can change the regression line rather significantly)

## [Gradient Descent](Gradient_Descent)
Another way of finding the slope and intercept parameters is [Gradient Descent Algorithm](Gradient_Descent), 
- which, usually, gives approximate solution,
- but works faster for [Multivariate Linear Regressions](Multivariate_Linear_Regression)


## [Multivariate Linear Regression](Multivariate_Linear_Regression)
<!-- Main: Multivariate Linear Regression -->
We can use the regression to fit a linear model for several variables.

## In R
```
1. lm - linear model 
lm1 = lm(diff ~ bmi)

plot(diff ~ bmi)
abline(lm1)

1. summary of regression
summary(lm1)

1. the residual difference for each observation
lm1$residuals
```

Logarithmic transformation
```
lm1 = lm(diff ~ log10(bmi))
```


## Try it

- the line from above, on points
- $\lambda = 0$ gives OLS
- make $\lambda$ bigger and the slope goes to 0
- click adds a point, and the line is fit again

{% include model-playground.html mode="ridge" title="Linear regression" %}

## Applications
when to use it:
- target is a number, not a category
- relation between $X$ and $Y$ is more or less linear
- and we want a model we can read and explain

e.g.
- price of a house from its size
- sales from money spent on ads
- how much $Y$ grows when $X$ grows by 1


## See Also
- Multivariate Linear Regression
- Gradient Descent


## Sources
- [Statistics: Making Sense of Data (coursera)](Statistics__Making_Sense_of_Data_%28coursera%29)
