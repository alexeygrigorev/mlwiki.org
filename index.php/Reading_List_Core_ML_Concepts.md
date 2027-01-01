---
layout: default
permalink: /Reading_List_Core_ML_Concepts
tags:
- core-ml-concepts
title: "Reading List: Core ML Concepts"
description: "The core machine learning articles on ML Wiki, grouped by what each concept is: data preparation steps, supervised models, unsupervised methods, training and optimization methods, two known problems, and evaluation and model selection methods."
last_updated: 2027-01-01
published: false
---

## Reading List: Core ML Concepts

[Machine learning](Machine_Learning) is the field of study that gives computers the ability to learn without being explicitly programmed. Below are 37 ML Wiki articles on its core concepts. We group them by what each concept is: a preparation step, a model, a training method, a problem or an evaluation method.

The groups go in the order in which you need them. You prepare the data first. Then you choose a model, and the choice depends on whether the data has labels. A training method fits the model to the data. The fitted model can still go wrong in two known ways, and with the evaluation methods in the last group you detect that.

### Data Preparation Steps

These are the operations you apply to a data set before you train a model on it. The first three are about bad values. The next two change the form and the scale of the values. The last three reduce the number of features.

- [Data Cleaning](Data_Cleaning) - the problems that occur in data: missing values, outliers, noise and duplicates. There's a tool for each one, such as anomaly detection for outliers.
- [Handling Missing Values](Handling_Missing_Values) - a value can be missing because nobody collected it or because the attribute doesn't apply. You can eliminate the row or the column, fill in a constant, replace the value with the mean, or predict it with a model.
- [Outliers](Outliers) - objects whose characteristics differ from most of the other objects. You detect them with summary statistics, boxplots and scatter plots, or with anomaly detection.
- [Data Transformation](Data_Transformation) - normalization, discretization, aggregation and generalization. Generalization replaces low-level values by higher-level ones, for example a full postal address by a zip code.
- [Feature Normalization](Feature_Normalization) - transforms all values of a continuous variable to the same scale. The two approaches are min-max and $z$-score.
- [Feature Selection](Feature_Selection) - from $D$ features you keep a subset, drop the rest and train on the subset only. Filters score each feature on its own, and wrappers score whole subsets with the actual model.
- [Dimensionality Reduction](Dimensionality_Reduction) - maps data from $\mathbb R^D$ with a large $D$ to $\mathbb R^d$ with $d \ll D$. It tends to reduce overfitting, but it can also remove important information.
- [Principal Component Analysis](Principal_Component_Analysis) - the most popular dimensionality reduction technique. It projects the data onto the direction that gives the smallest squared distance between each data point and its projection.

### Supervised Models

In supervised learning you fit a model to examples that come with the right answers. The first three models here predict a number, and logistic regression turns the linear model into a classifier. A neural network consists of units, and the simplest unit is a logistic regression. Kernel methods come right after support vector machines because you train a support vector machine with a kernel. Decision trees and nearest neighbors do both classification and regression.

- [Linear Regression](Linear_Regression) - models the relationship between a dependent variable $Y$ and an independent variable $X$ with a line. It picks the line that minimizes the sum of squared residuals.
- [Multivariate Linear Regression](Multivariate_Linear_Regression) - uses several features together to predict $Y$, for example a house price from the number of bedrooms, the number of floors, the age and the size.
- [Ridge Regression](Ridge_Regression) - decreases the variance of the regression parameters by accepting some bias in them. It helps when the independent variables are collinear and small differences in the input would change the estimates a lot.
- [Logistic Regression](Logistic_Regression) - a classification algorithm for the binary problem $y \in \{0, 1\}$. Its output stays between 0 and 1, so you can treat it as a probability.
- [Neural Networks](Neural_Networks) - a model that consists of many activation units, where the simplest unit is equivalent to logistic regression. It handles problems with many features, where logistic regression would need a high-order polynomial.
- [Support Vector Machines](Support_Vector_Machines) - a large-margin classifier. It separates two classes with the hyperplane that has the widest margin from the closest samples, and these samples are the support vectors.
- [Kernel Methods](Kernel_Methods) - a kernel is a generalized dot product. It maps the data, often implicitly, into a high-dimensional feature space, and you construct the model there from inner products only. Support vector machines are the main use.
- [Decision Tree (Data Mining)](Decision_Tree_(Data_Mining)) - predicts the class or the value of an instance by following a sequence of simple tests on its attributes. The algorithm builds the tree from training data by recursive splitting, and at each node it keeps the split with the highest information gain.
- [K-Nearest Neighbors](KNN) - looks at the $k$ nearest neighbors of a point. For classification it predicts the most frequent class among them, and for regression it predicts the average of their target values.

### Unsupervised Methods

These methods work on data without labels. Four of them are about clustering, and topic models apply clustering to text documents. Association rules and anomaly detection look for patterns and for the observations that break them.

- [Cluster Analysis](Cluster_Analysis) - finding groups of similar objects in the data, where a similarity or distance function defines what similar means. Applications include customer segmentation and collaborative filtering.
- [K-Means](K-Means) - the most popular clustering algorithm. You choose the number of clusters $k$, and the Lloyd algorithm repeats two steps: it assigns each example to the closest centroid and then moves each centroid to the average of its group.
- [Hierarchical Clustering](Hierarchical_Clustering) - builds a hierarchy of clusters. Agglomerative clustering starts with every observation in its own cluster and merges pairs of clusters. Divisive clustering starts with one cluster and splits it recursively.
- [DBSCAN (density-based clustering)](DBSCAN) - counts the points within a radius $\epsilon$ around each point. Points with enough neighbors are core points, clusters form around them, and the algorithm discards the noise points. It finds clusters of different shapes but not of different densities.
- [Topic Models](Topic_Models) - a probabilistic approach to document clustering. You create a generative model for text documents and find the latent topics that generated them. A document can belong to several topics, each with some probability.
- [Association Rule Mining](Association_Rule_Mining) - finds all rules $X \to Y$ whose support and confidence pass the minimum thresholds, for example $\text{wings} \to \text{beak}$.
- [Anomaly Detection](Anomaly_Detection) - identifies observations that deviate markedly from the majority of the data. The most common setting is unsupervised: there are no labels, and anomalies are the points that look different from the rest.

### Training and Optimization Methods

A model has parameters, and a cost function $J$ measures how badly a given set of parameters fits the data. Each of the first three methods finds parameters with a low cost in a different way. Regularization changes the cost function.

- [Gradient Descent](Gradient_Descent) - minimizes a cost function $J$. You start with some parameters and keep changing them to reduce $J$ until you end up in a minimum. The learning rate $\alpha$ sets the size of the steps.
- [Normal Equation](Normal_Equation) - computes the coefficients of multivariate linear regression analytically. It's a one-step algorithm, as opposed to gradient descent.
- [Genetic Algorithms](Genetic_Algorithms) - solve optimization problems with ideas borrowed from biology. You start with a population of candidate solutions, score each one, keep the best, apply random mutations and cross-over, and repeat for several generations.
- [Regularization](Regularization) - a technique you use against overfitting. It keeps all the features but adds a penalty to the cost function, so the parameters $\theta$ stay small.

### Two Known Problems

Overfitting and the curse of dimensionality are problems and not methods. Overfitting happens to a trained model. The curse of dimensionality happens in high-dimensional space, where it affects every method that relies on distances.

- [Overfitting](Overfitting) - with too many features the hypothesis fits the training set well, with $J(\theta) \approx 0$, but fails to generalize to new examples. People also call it high variance. The expected test error decomposes into bias, variance and irreducible noise.
- [Curse of Dimensionality](Curse_of_Dimensionality) - in high-dimensional space the distance between each pair of points is almost the same. Similarity functions behave poorly, nearest neighbors make less sense and clustering becomes difficult. Dimensionality reduction is one way to deal with it.

### Evaluation and Model Selection Methods

You measure how good a classifier is with the first three methods. The next two use such measurements to choose between candidate models. You run the last two to find out why a model makes large errors.

- [Evaluation of Binary Classifiers](Evaluation_of_Binary_Classifiers) - you need evaluation to predict classes of new data, to compare models, and inside training, as in decision tree pruning. You set a baseline first: the accuracy of the trivial classifier that always predicts the majority class.
- [Precision and Recall](Precision_and_Recall) - two quality metrics that come from information retrieval. Precision is the share of returned documents that are relevant, and recall is the share of relevant documents that the system returns. Returning more documents improves recall and reduces precision.
- [ROC Analysis](ROC_Analysis) - plots the true positive rate of a binary classifier against its false positive rate. The curve doesn't change when the proportion of positive to negative instances changes.
- [Cross-Validation](Cross-Validation) - you split the data into a training set and a test set at random. To find the best value of a parameter, you add a third set, the cross-validation set, and compare the candidates on it.
- [Model Selection](Model_Selection) - fitting parameters such as the learning rate $\alpha$, the regularization term $\lambda$ or the degree of a polynomial. You compare the candidates on data the model didn't train on.
- [Learning Curves](Learning_Curves) - a plot of the training error and the cross-validation error against the size of the training set. You use it to sanity-check a model and to diagnose high bias.
- [Machine Learning Diagnosis](Machine_Learning_Diagnosis) - tests you run when a model makes large errors. They tell you whether the model has high bias or high variance, and so what to try: more training examples, fewer or more features, or a larger or smaller $\lambda$.

### Earlier Reading Paths

You need matrices and probabilities to read the articles above. Two earlier reading paths cover them. [Reading List: Linear Algebra](Reading_List_Linear_Algebra) goes from matrix multiplication to the singular value decomposition and linear independence. [Reading List: Probability & Statistics](Reading_List_Probability_and_Statistics) goes from the Bernoulli distribution to point estimates.
