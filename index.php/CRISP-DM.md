---
layout: default
permalink: /CRISP-DM
tags:
- data-mining
title: CRISP-DM
description: "CRISP-DM is the standard process model for data mining projects: business understanding, data understanding, preparation, modeling, evaluation, and deployment."
last_updated: 2026-09-23
---
## Data Mining Process
CRISP-DM [link](http://en.wikipedia.org/wiki/Cross_Industry_Standard_Process_for_Data_Mining)
- CRISP-DM (CRoss Industry Standard Process for Data Mining)
- <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/ufrt/kddm/datamining-process.png" alt="Image">
- there are 6 steps 

CRISP-DM: four levels of abstraction 
- Phases 
  - Example: Data Preparation 
- Generic Tasks 
  - A stable, general and complete set of tasks 
  - Example: Data Cleaning 
- Specialized Task
  - A specific task that belongs to a generic task 
  - Example: Missing Value Handling 
- Process Instance 
  - How a specific task is carried out?
  - Example: The mean value for numeric attributes and the most frequent for categorical attributes


### Business Understanding
Main Objectives 
- Define the success criteria 
- Forms of output?
- How to integrate the output with existing technologies?


### Data Understanding
Main Objectives 
- Collect the data
  - What are the data sources? 
  - a lot of links at [Data Sources](Data_Sources)
- [Summarizing Data](Summarizing_Data): First Look at the Data
- [Exploratory Data Analysis](Exploratory_Data_Analysis)
  - building simple data [Plots](Plots) ([Histogram](Histogram)s, etc)
  - to help to understand the [Distribution](Distribution) of data
- [Univariate Analysis](Univariate_Analysis) - to analyze how variable values behave in isolation
- [Bivariate Analysis](Bivariate_Analysis) - to analyze how two variables interact


### Data Preparation
Need to prepare data so it can be processed by Models
- [Data Cleaning](Data_Cleaning) - Handling Noise, [Anomaly Detection](Anomaly_Detection), Duplicate Detection, etc
- [Data Transformation](Data_Transformation) - [Data Normalization](Data_Normalization), [Data Discretization](Data_Discretization)
- [Data Reduction](Data_Reduction)


### Modeling
Prediction Tasks 
- models to predict unknown or future values
- Classification Models: predict a categorical value
- Regression Models: predict a continuous value

Description Tasks
- Goal: find patterns / clusters that describe a data set 
- [Cluster Analysis](Cluster_Analysis): find clusters in data
- Extraction of local patterns: find local properties in a data set 


### Evaluation
Main Questions 
- How to evaluate a method? - [Error Analysis](Error_Analysis)
- How to compare different models that solve same problem? - [Cross-Validation](Cross-Validation) and 

Objective Measures:
- Error rate of a classifier - [Error Metrics](Error_Metrics)
- Conference of associative rules 

Subjective Measures:
- Visualization

### Deployment
Main Objectives
- Put the model into production use
- Integrate the results with the existing systems and reports
- Monitor the model after deployment: data changes, and the model degrades
- Plan the next iteration: what deployment shows feeds back into Business Understanding



## Worked Example
- project: churn, mobile operator
- Business Understanding: saved subscribers; a ranked list for the campaign
- Data Understanding: billing, support tickets, 12 months
- Data Preparation: tenure, bill, support calls → target: churn next month
- Modeling: decision tree, logistic regression
- Evaluation: 40% of the leavers in the top 5% by score (the tree)
- Deployment: monthly scoring; offer to the top 5%; retraining

## Variants and Extensions
- KDD Process: the academic process CRISP-DM is based on. Selection, Preprocessing, Transformation, Data Mining, Interpretation. It has no business and deployment phases.
- SEMMA: the process of SAS. Sample, Explore, Modify, Model, Assess. Only the technical part of a project: it starts with the data, not with the business problem.
- In practice CRISP-DM is rarely followed strictly from the first phase to the last: the phases are iterated, and a project often returns from Modeling to Data Preparation or from Evaluation to Business Understanding.

## Applications
- Customer analytics: churn prediction, customer segmentation, next-best-offer
- Banking: credit scoring, fraud detection
- Manufacturing: predictive maintenance
- Any data mining project that has to be planned, documented and handed over to a business team


## See Also

- [Data Mining](Data_Mining)
- [Exploratory Data Analysis](Exploratory_Data_Analysis)
- [Data Analysis](Data_Analysis)
- [Cluster Analysis](Cluster_Analysis)

## Sources
- [Data Mining (UFRT)](Data_Mining_%28UFRT%29)
<div class="mlwiki-newsletter">
  <h2>DataTalks.Club Weekly</h2>
  <p>Every Monday, DataTalks.Club sends a weekly email to 155,000+ subscribers with the week's upcoming live events, free course launches, new articles, podcast episodes, and community news. You can subscribe here and unsubscribe at any time.</p>
  <form class="mlwiki-newsletter-form" data-mlwiki-newsletter-form method="post" action="https://relay.datatalks.club/api/public/lists/dtc-newsletter/subscribe">
    <input type="email" name="email" required placeholder="you@example.com" autocomplete="email" aria-label="Email">
    <input type="text" name="company" tabindex="-1" autocomplete="off" class="mlwiki-newsletter-hp" aria-hidden="true">
    <button type="submit">Subscribe</button>
  </form>
  <p class="mlwiki-newsletter-status" data-mlwiki-newsletter-status role="status" hidden></p>
</div>
<script src="{{ '/assets/js/newsletter-signup.js' | relative_url }}" defer></script>
