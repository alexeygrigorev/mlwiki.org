---
layout: default
permalink: /Kernel_Methods
tags:
- kernels
title: Kernel Methods
---

## Kernel Methods

[Support Vector Machines](Support_Vector_Machines)



Kernel is a generalized [dot product](Dot_Product) 
- [Latent Semantic Analysis](Latent_Semantic_Analysis) captures semantic relations between terms 
- drawback: computationally expensive

[Kernel Methods](Kernel_Methods)
- data items are mapped into some high-dimensional space where we use [Inner Product](Inner_Product) for constructing models
- kernel acts as an "interface" between the model and the high-dimensional space
- by defining (often implicitly) a mapping function that transform the input space to some (possibly very high dimensional) feature space

Just dot product is enough for many algorithms:
- Perceptron
- [Principal Component Analysis](Principal_Component_Analysis) -> Kernel PCA
- [Ridge Regression](Ridge_Regression) -> Kernel Ridge Regression





## Use of Kernels
### Classification
Support Vector Machines

### [Text Mining](Text_Mining)
[Latent Semantic Kernels](Latent_Semantic_Kernels): Use Latent Semantic Analysis

### [Clustering Analysis](Cluster_Analysis)
- kernel k-means and [Spectral Clustering](Spectral_Clustering) work with the kernel matrix instead of the original data


### Regression
Support Vector Regression
- Smola, Alex J., and Bernhard Schölkopf. "A tutorial on support vector regression." 2004. [link](http://lasa.epfl.ch/teaching/lectures/ML_Phd/Notes/nu-SVM-SVR.pdf)


### [Anomaly Detection](Anomaly_Detection)
- one-class SVM: learns the boundary of the normal data in the feature space

### Gaussian Processes
- a Gaussian process is specified by a covariance function, which is a kernel $k(\mathbf x, \mathbf z)$

### Kernel Density Estimation
- the density at a point is a sum of kernels centered at the data points


## Kernels
### Data Span Solution
Choosing a kernel $\equiv$ choosing a feature space 
- $k(\mathbf x, \mathbf z) = \langle \varphi(\mathbf x), \varphi(\mathbf z) \rangle$
- given a dataset, apply $k$ to each pair and get a Kernel [Matrix](Matrix) (also called [Gram Matrix](Gram_Matrix))

$$K = \begin{bmatrix}
k(\mathbf x_1, \mathbf x_1) & k(\mathbf x_1, \mathbf x_2) & \cdots & k(\mathbf x_1, \mathbf x_n) \\ 
k(\mathbf x_2, \mathbf x_1) & k(\mathbf x_2, \mathbf x_2) & \cdots & k(\mathbf x_2, \mathbf x_n) \\ 
\vdots & \vdots & \ddots & \vdots\\ 
k(\mathbf x_n, \mathbf x_1) & k(\mathbf x_n, \mathbf x_2) & \cdots & k(\mathbf x_n, \mathbf x_n) \\ 
\end{bmatrix}$$


If we have a linear learning machine with parameters $\mathbf w$, 
- then the function we try to learn is modeled by $f(\mathbf x) = \mathbf w^T \varphi(\mathbf x)$
- we can express $\mathbf w$ as a combination of training points: $\mathbf w = \sum_{i = 1}^{n} \alpha_i \, \varphi(\mathbf x_i)$ (i.e. the solution lies in the span of the data)
- then $f(\mathbf x) = \sum_{i = 1}^{n} \alpha_i \, k(\mathbf x_i, \mathbf x)$


### Mercer Kernels
- a kernel is a Mercer kernel if every kernel matrix built from it is positive semi-definite
- then $k(\mathbf x, \mathbf z) = \langle \varphi(\mathbf x), \varphi(\mathbf z) \rangle$ for some feature map $\varphi$ (Mercer's theorem)


### Types
We can combine Kernels: 
- given base kernel $k(\mathbf x, \mathbf z)$ (can be a dot product $k(\mathbf x, \mathbf z) = \langle \mathbf x, \mathbf z \rangle)$)
- Polynomial Kernel: $k'(\mathbf x, \mathbf z) = \big( k(\mathbf x, \mathbf z) + D \big)^p$
- Gaussian Kernel: $k'(\mathbf x, \mathbf z) = \exp \left( \cfrac{k(\mathbf x, \mathbf x) - 2 \, k(\mathbf x, \mathbf z) + k(\mathbf z, \mathbf z)}{\sigma^2} \right)$


## Advantages and limitations
advantages:

- linear algorithm + kernel instead of dot product = nonlinear model; the algorithm itself does not change
- kernels for non-vector data: strings, graphs, text

limitations:

- kernel matrix is $n \times n$: memory / time grow as $n^2$
- bad kernel (bad parameters) - bad model

## See also
- [Support Vector Machines](Support_Vector_Machines)
- [Kernel Linear Regression](Kernel_Linear_Regression)
- [Latent Semantic Kernels](Latent_Semantic_Kernels)

## References
- Hofmann, Thomas, Bernhard Schölkopf, and Alexander J. Smola. "Kernel methods in [machine learning](Machine_Learning)." 2008. [link](http://www.kernel-machines.org/publications/pdfs/0701907.pdf)


## Sources
- Cristianini, Nello, John Shawe-Taylor, and Huma Lodhi. "Latent semantic kernels." 2002. [link](http://eprints.soton.ac.uk/259781/1/LatentSemanticKernals_JIIS_18.pdf)
