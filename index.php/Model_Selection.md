---
layout: default
permalink: /Model_Selection
tags:
- machine-learning
title: Model Selection
---
## Model Selection
Model Selection is a way to fit parameters such as 
- learning rate $\alpha$ for [Gradient Descent](Gradient_Descent)
- [regularization](Regularization) term $\lambda$ for Regularization
- what degree of polynomial to use (see [Cross-Validation#Cross-Validation](Cross-Validation#cross-validation))
- and so on 

## Criteria for Model Selection
- Cross-Validation


## Worked example
polynomial degree by cross-validation (CV errors):

- degree 1: 0.42
- degree 3: 0.25
- degree 10: 0.38

pick degree 3 - lowest CV error. Training error would keep falling with the degree and would pick degree 10: [Overfitting](Overfitting)

## Advantages and limitations
advantages:

- candidates (degree, $\lambda$, $\alpha$, ...) are compared on data the model did not train on

limitations:

- every comparison is a training run; with cross-validation, several runs
- many comparisons against one validation set overfit that set

## See also
- [Cross-Validation](Cross-Validation)
- [Learning Curves](Learning_Curves)
- [Machine Learning Diagnosis](Machine_Learning_Diagnosis)
- [Regularization](Regularization)

## Sources
- [Machine Learning (coursera)](Machine_Learning_%28coursera%29)
