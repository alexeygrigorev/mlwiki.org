---
layout: default
permalink: /Reading_List_Core_ML_Concepts
tags:
- core-ml-concepts
title: "Reading List: Core ML Concepts"
description: "An overview of the core machine learning concepts on ML Wiki, organized by the workflow: preparing data, supervised and unsupervised learning, model selection and evaluation, generalization, and further methods."
last_updated: 2026-12-31
published: false
---

## Reading List: Core ML Concepts

[Machine learning](Machine_Learning) is the field of study that gives computers the ability to learn without being explicitly programmed. Its core concepts follow the order of the work. The first stage works with data in the form in which it was collected. The data then gets turned into features a model can use.

When the data has labels, the work continues with supervised learning. When it doesn't, unsupervised learning looks for structure instead. Any model then has to be selected and evaluated. Every evaluation has to answer the generalization question: whether the model will work on data it hasn't seen. Methods that extend the basic toolkit in specific directions come last.

We follow the workflow here, not a ranking. Problems in the data cost the most when they're found late. A model can't be judged before it exists. The generalization question makes sense only once there's a trained model to check against new data. Every stage gets its own section, with the ML Wiki articles for that stage.

### Preparing the Data

Real data arrives with missing values, extreme values and noise. It also arrives in whatever form the source system happened to store it. Model work starts only after someone has looked at these problems. Problems that stay in the data affect every later stage. A classifier trained on corrupted rows learns the corruption together with the real structure.

- [Data Cleaning](Data_Cleaning) - the problems that occur in data and the tools for them: missing values, outliers and noise.
- [Handling Missing Values](Handling_Missing_Values) - the options for a missing value: eliminate the row or the column, fill in a constant, replace with the mean, or predict the value with a model.
- [Data Transformation](Data_Transformation) - reshaping data before use: aggregation, and generalization, replacing low-level values by higher-level abstractions.
- [Feature Normalization](Feature_Normalization) - bringing the values of a continuous variable to the same scale, by min-max normalization or by z-score. It's done at the data transformation stage.
- [Feature Selection](Feature_Selection) - from $D$ features keep a subset, drop the rest, and train on the subset only.
- [Outliers](Outliers) - objects whose characteristics differ from most of the other objects. They're detected with summary statistics, boxplots and other plots, or with anomaly detection.

### Supervised Learning

In supervised learning each training example includes the answer: a class for classification, a number for regression. The model is fitted to the labelled data, usually by minimizing a cost function, and then used to predict answers for new examples. Fitting is most often done by [gradient descent](Gradient_Descent). Gradient descent starts from initial parameters and keeps changing them to reduce the cost $J$. Each step is scaled by the learning rate, and the process stops once it reaches a minimum.

- [Decision Tree (Data Mining)](Decision_Tree_(Data_Mining)) - predicts a class or a value by a sequence of simple tests on the attributes. It's learned by recursive splitting on the highest information gain and is pruned against overfitting.
- [Logistic Regression](Logistic_Regression) - a binary classification problem, $y \in \{0, 1\}$, approached from the linear regression model that has to be adapted to it.
- [Support Vector Machines](Support_Vector_Machines) - a large-margin classifier: it separates the two classes with the hyperplane that has the widest margin from the closest samples, the support vectors.
- [KNN](KNN) - $K$ nearest neighbors: a simple and popular method that decides from the $k$ closest neighbors of a point.
- [Linear Regression](Linear_Regression) - models the relationship between a dependent variable $Y$ and an independent variable $X$ with the line that minimizes the sum of squared residuals, the method of least squares.
- [Multivariate Linear Regression](Multivariate_Linear_Regression) - linear regression with several features used together, for example predicting a house price from the number of bedrooms and floors.
- [Normal Equation](Normal_Equation) - computes the coefficients of multivariate linear regression analytically, in one step, as opposed to the iterative gradient descent.

### Unsupervised Learning

Without labels there's nothing to predict, so the task changes. The work is to find groups in the data, compress it into fewer dimensions, or find patterns and deviations. Similarity has to be defined first, usually by a distance function. What structure comes out depends on the choices made here. The distance, the number of groups and where to cut are the choices that matter here.

- [Cluster Analysis](Cluster_Analysis) - finding groups of similar objects in the data, with similarity measured by a similarity or distance function. Applications include customer segmentation.
- [K-Means](K-Means) - the most popular clustering algorithm. It partitions points into $k$ clusters, and the Lloyd algorithm is the standard implementation.
- [Hierarchical Clustering](Hierarchical_Clustering) - builds a hierarchy of clusters: agglomerative clustering merges clusters bottom up, divisive clustering splits them top down, so the number of clusters doesn't have to be fixed in advance.
- [DBSCAN](DBSCAN) - density-based clustering: points with enough neighbors within a radius $\epsilon$ are core points, clusters form around them, and noise points are discarded.
- [Dimensionality Reduction](Dimensionality_Reduction) - techniques for reducing the dimensionality of a data set, treated together with overfitting and with feature selection.
- [Principal Component Analysis](Principal_Component_Analysis) - the most popular dimensionality reduction technique. It projects the data onto the line that minimizes the squared distance between each point and its projection.
- [Association Rule Mining](Association_Rule_Mining) - finding all rules $X \to Y$ that pass minimum support and minimum confidence thresholds. The rules are predictive patterns in the data.
- [Anomaly Detection](Anomaly_Detection) - identifying observations that deviate markedly from the majority of the data, with the supervised, unsupervised and semi-supervised settings treated separately.

### Model Selection and Evaluation

A project rarely produces one model. It produces several candidate models and several values of every parameter, and someone has to choose. Model selection is that choice, and evaluation is the measurement the choice rests on.

The standing rule of this stage is simple. The data used for choosing isn't the data used for the final measurement. A parameter picked because it scored best on the test set has already fitted that test set.

- [Model Selection](Model_Selection) - fitting parameters such as the learning rate $\alpha$, the regularization term $\lambda$ or the degree of a polynomial. Cross-validation is named as a criterion.
- [Cross-Validation](Cross-Validation) - split the data into training, cross-validation and test sets, choose the parameter by the cross-validation error, and report the test error. The K-fold variant repeats the split $K$ times and averages the results.
- [Evaluation of Binary Classifiers](Evaluation_of_Binary_Classifiers) - why evaluation is needed: models must predict classes of new unlabeled data, models have to be compared, and evaluation is also part of training, as in decision tree pruning. A baseline comes first.
- [ROC Analysis](ROC_Analysis) - shows the performance of a binary classifier by plotting the true positive rate against the false positive rate. The curve is insensitive to the class distribution.
- [Precision and Recall](Precision_and_Recall) - the other popular pair of metrics for a classification system, defined for information retrieval and for classification, together with the F measure that combines them.
- [Learning Curves](Learning_Curves) - plots of the training error and the cross-validation error against the size of the training set. A diagnosis technique for sanity-checking a model and improving its performance.

### Generalization

One property decides whether the whole workflow worked: generalization. A model has to work on new examples, not only on the ones it was trained on. These concepts describe how generalization fails and what's done about it. They apply to every method above, so they're treated separately here. A decision tree, a regression and a clustering pipeline can each fail in these ways.

- [Overfitting](Overfitting) - the model fits the training set well, with cost close to zero, but fails to generalize to new examples. The expected test error is decomposed into bias, variance and irreducible noise, and overfitting is treated as high variance.
- [Regularization](Regularization) - a technique against overfitting. It keeps all the features but reduces the magnitude of the parameters, and it applies when many features each contribute a little to the prediction.
- [Ridge Regression](Ridge_Regression) - decreases the variance of regression parameters by accepting some bias in them. It's useful when independent variables are collinear and the unbiased estimates have huge variance.
- [Curse of Dimensionality](Curse_of_Dimensionality) - in high-dimensional space distances become less meaningful, the distances between pairs of points are almost the same, and similarity functions behave poorly.
- [Machine Learning Diagnosis](Machine_Learning_Diagnosis) - when a model makes large errors, a checklist of what to try: more training examples, a smaller or larger set of features, polynomial features, and increasing or decreasing the regularization parameter.

### Further Methods

The methods in this section don't form a stage of the workflow. Each one extends the toolkit in a different direction.

Neural networks give more flexible models, and kernel methods compute similarity in a different way. Genetic algorithms search by evolution instead of by gradient, while topic models find probabilistic structure in text.

- [Neural Networks](Neural_Networks) - motivated by problems with many features and complex structure, where fitting logistic regression would require a high-order polynomial and the number of combined features explodes.
- [Kernel Methods](Kernel_Methods) - the kernel as a generalized dot product, connected to support vector machines and to latent semantic analysis, with the computational cost named as the drawback.
- [Genetic Algorithms](Genetic_Algorithms) - optimization algorithms borrowed from biology: keep a population of candidate solutions, score them, keep the best candidates, and apply mutations and cross-over over several generations.
- [Topic Models](Topic_Models) - a probabilistic approach to document clustering: build a generative model of the documents and find the latent topics that generated them, with each document belonging to topics with some probability.

### Reading the Map

Read in order, the sections are one pass through a machine learning project. The pass runs from cleaning the data to checking the result against the ways generalization fails. Read in any other order, they're the reference shelf for the stage you're stuck on. The mathematics behind this one is in the two earlier reading paths: [Reading List: Linear Algebra](Reading_List_Linear_Algebra) and [Reading List: Probability & Statistics](Reading_List_Probability_and_Statistics).
