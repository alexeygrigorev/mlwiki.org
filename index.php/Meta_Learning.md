---
layout: default
permalink: /Meta_Learning
tags:
- machine-learning
title: Meta Learning
---
## Meta Learning
In [Machine Learning](Machine_Learning) there are so-called *meta*-tasks: 
- [Model Selection](Model_Selection)
- Parameter Tuning
- Estimating model's ability to generalize to new data


Meta Learning is a set of Machine Learning techniques for addressing these tasks. The most popular are
- [Cross-Validation](Cross-Validation) for estimating the prediction quality of models 
- Ensemble Learning for creating stronger models by combining several weaker ones

These techniques generate samples from the data and then train and evaluate models based on these samples

They all have two common steps:
- samples are generated from the input data
- Machine Learning models are trained on these samples 


## Scalable Meta Learning
See the paper by S. Schelter: 
- Schelter, Sebastian, et al. "Efficient Sample Generation for Scalable Meta Learning." ([pdf](http://ssc.io/wp-content/uploads/2014/11/ICDE15_research_150.pdf)


## Worked example
[Cross-Validation](Cross-Validation) as a meta learning procedure:

- split the data into 3 folds; train on 2 folds, test on the remaining fold; rotate
- fold errors: 0.20, 0.30, 0.25
- estimate of the generalization error: $(0.20 + 0.30 + 0.25) / 3 = 0.25$

models and parameters are compared by this estimate, not by the training error

## Advantages and limitations
advantages:

- model and parameter choices are measured, not guessed
- the same procedure works for any model class

limitations:

- expensive: every candidate is extra training runs
- a validation set reused for many decisions gets overfitted: the estimate becomes optimistic

## See also
- [Model Selection](Model_Selection)
- [Cross-Validation](Cross-Validation)
- [Machine Learning Diagnosis](Machine_Learning_Diagnosis)

## Links
- http://en.wikipedia.org/wiki/Meta_learning_(computer_science)
- http://www.scholarpedia.org/article/Metalearning for thorough treatment 


## Sources
- Schelter, Sebastian, et al. "Efficient Sample Generation for Scalable Meta Learning." ([pdf](http://ssc.io/wp-content/uploads/2014/11/ICDE15_research_150.pdf) [poster](http://www.icde2015.kr/media/posters/150.pdf))
