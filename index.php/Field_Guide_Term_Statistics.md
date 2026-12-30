---
layout: default
permalink: /Field_Guide_Term_Statistics
tags:
- statistics
title: "Field Guide Term Statistics"
description: "Counts of how often MLWiki glossary terms appear in 11,255 AI Engineering Field Guide job postings: the top 50 terms, the matching method and its limits."
last_updated: 2026-12-30
published: false
---
## Field Guide Term Statistics

Of 691 MLWiki glossary terms, 167 appear in at least one posting and 524 appear in none. The top term is Machine Learning: 4,047 of 11,255 postings (35.96%).

## Method

- **Posting set.** The AI Engineering Field Guide posting set, December 2026 refresh: 11,255 postings in `data_raw` batches 2026-02-04, 2026-02-27, 2026-03-27, 2026-04-22, 2026-05-29, 2026-06-25, 2026-07-22, 2026-08-25, 2026-09-23, 2026-11-06 and 2026-12-17 (one file per posting; the batch counts sum to 11,255, matching `all_jobs_dedup.csv` minus its header). Every number on this page uses this one denominator: 11,255.
- **Term list.** MLWiki article titles (743 files in the article inventory), minus course pages (Coursera/ULB/UFRT), book pages, interview-question pages and utility pages: 691 glossary terms. A trailing parenthetical qualifier is dropped from the term (Basis (Linear Algebra) counts as "basis"; Indexing (databases) counts as "indexing"); the full counts dataset keeps the full page name.
- **Matching.** Case-insensitive exact-phrase matching on word tokens over the full posting text (title, company and description, as stored in `data_raw`). A hyphen counts as a space. A posting counts once per term, however many times the term occurs in it. Share = postings with the term / 11,255.

## Limits

This is phrase matching, not sense disambiguation: a term that is also an ordinary English word is counted wherever the word appears — BASE (2,499), Basis (2,047), Mean, Limit/Limits and Trace are the clear cases in the top 50, and their counts overstate glossary usage. There is no stemming: Function (1,246) and Functions (1,315) are separate articles and are counted separately. A zero count means the exact phrase does not appear, not that employers never ask for the concept in other words.

## Top 50 terms

The 50 terms below are the most frequent, in order. Each one links to its MLWiki article.

| # | Term | Postings | Share |
|---|---|---|---|
| 1 | [Machine Learning](https://mlwiki.org/Machine_Learning) | 4,047 | 35.96% |
| 2 | [Databases](https://mlwiki.org/Databases) | 3,305 | 29.36% |
| 3 | [Optimization](https://mlwiki.org/Optimization) | 2,826 | 25.11% |
| 4 | [BASE](https://mlwiki.org/BASE) | 2,499 | 22.2% |
| 5 | [Basis](https://mlwiki.org/Basis_(Linear_Algebra)) | 2,047 | 18.19% |
| 6 | [Language Models](https://mlwiki.org/Language_Models) | 1,740 | 15.46% |
| 7 | [Functions](https://mlwiki.org/Functions) | 1,315 | 11.68% |
| 8 | [Function](https://mlwiki.org/Function) | 1,246 | 11.07% |
| 9 | [Database](https://mlwiki.org/Database) | 1,209 | 10.74% |
| 10 | [NLP](https://mlwiki.org/NLP) | 1,124 | 9.99% |
| 11 | [Bias](https://mlwiki.org/Bias) | 953 | 8.47% |
| 12 | [Data Sources](https://mlwiki.org/Data_Sources) | 887 | 7.88% |
| 13 | [Sets](https://mlwiki.org/Sets) | 721 | 6.41% |
| 14 | [Experiments](https://mlwiki.org/Experiments) | 716 | 6.36% |
| 15 | [NoSQL](https://mlwiki.org/NoSQL) | 701 | 6.23% |
| 16 | [Graph](https://mlwiki.org/Graph) | 672 | 5.97% |
| 17 | [Consistency](https://mlwiki.org/Consistency) | 615 | 5.46% |
| 18 | [Statistics](https://mlwiki.org/Statistics) | 518 | 4.6% |
| 19 | [Graphs](https://mlwiki.org/Graphs) | 449 | 3.99% |
| 20 | [Redis](https://mlwiki.org/Redis) | 420 | 3.73% |
| 21 | [Data Analysis](https://mlwiki.org/Data_Analysis) | 417 | 3.71% |
| 22 | [Limits](https://mlwiki.org/Limits) | 407 | 3.62% |
| 23 | [Model Selection](https://mlwiki.org/Model_Selection) | 364 | 3.23% |
| 24 | [Anomaly Detection](https://mlwiki.org/Anomaly_Detection) | 318 | 2.83% |
| 25 | [Relational Databases](https://mlwiki.org/Relational_Databases) | 306 | 2.72% |
| 26 | [Indexing](https://mlwiki.org/Indexing_(databases)) | 302 | 2.68% |
| 27 | [Isolation](https://mlwiki.org/Isolation_(databases)) | 269 | 2.39% |
| 28 | [Neural Networks](https://mlwiki.org/Neural_Networks) | 221 | 1.96% |
| 29 | [Data Integration](https://mlwiki.org/Data_Integration) | 204 | 1.81% |
| 30 | [Mean](https://mlwiki.org/Mean) | 203 | 1.8% |
| 31 | [Distribution](https://mlwiki.org/Distribution) | 197 | 1.75% |
| 32 | [Independence](https://mlwiki.org/Independence) | 179 | 1.59% |
| 33 | [Distance](https://mlwiki.org/Distance) | 164 | 1.46% |
| 34 | [Limit](https://mlwiki.org/Limit) | 159 | 1.41% |
| 35 | [Trace](https://mlwiki.org/Trace_(Matrix)) | 150 | 1.33% |
| 36 | [Data Warehouse](https://mlwiki.org/Data_Warehouse) | 134 | 1.19% |
| 37 | [Hadoop](https://mlwiki.org/Hadoop) | 134 | 1.19% |
| 38 | [Data Collection](https://mlwiki.org/Data_Collection) | 132 | 1.17% |
| 39 | [Data Model](https://mlwiki.org/Data_Model) | 127 | 1.13% |
| 40 | [Data Warehousing](https://mlwiki.org/Data_Warehousing) | 118 | 1.05% |
| 41 | [Information Retrieval](https://mlwiki.org/Information_Retrieval) | 118 | 1.05% |
| 42 | [Data Transformation](https://mlwiki.org/Data_Transformation) | 117 | 1.04% |
| 43 | [Tokenization](https://mlwiki.org/Tokenization) | 112 | 1.0% |
| 44 | [Lift](https://mlwiki.org/Lift_(Data_Mining)) | 107 | 0.95% |
| 45 | [Probability](https://mlwiki.org/Probability) | 94 | 0.84% |
| 46 | [Linear Algebra](https://mlwiki.org/Linear_Algebra) | 75 | 0.67% |
| 47 | [Ontologies](https://mlwiki.org/Ontologies) | 75 | 0.67% |
| 48 | [Normalization](https://mlwiki.org/Normalization) | 74 | 0.66% |
| 49 | [XML](https://mlwiki.org/XML) | 71 | 0.63% |
| 50 | [Matrix](https://mlwiki.org/Matrix) | 68 | 0.6% |
