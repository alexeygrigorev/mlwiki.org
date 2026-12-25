---
layout: default
permalink: /Information_Retrieval_Models
tags:
- information-retrieval
- nlp
title: Information Retrieval Models
last_updated: 2026-09-23
---
## Information Retrieval Models
General goal of an [Information Retrieval](Information_Retrieval) systems: rank relevant items much higher than non-relevant
- to do it, the items must be scored 


*Retrieval function* is a scoring function that's used to rank documents 
- retrieval function is based on a [retrieval model](Information_Retrieval_Models)
- Retrieval Model defines the notion of relevance and makes it possible to rank the documents 


There are 5 categories of IR models
- they define the retrieval function in different ways 
- they also different in how they define/measure relevance


## Similarity-Based Models
- main assumption: relevance of a query $Q$ to the document $D$ is correlated with $\text{similarity}(Q, D)$
- i.e. the more similar a document $D$ to the query $Q$, the more relevant $Q$ to $D$ is 
- potentially can use any similarity function 


### Algebraic Model
[Vector Space Model](Vector_Space_Model)s are most well-known 
- use Bag-of-Word to build a [vector space](Vector_Spaces)
- both documents and the query are represented as vectors in this space
- each term is assigned some weight that reflects the importance of this term
- and then we use [Cosine Similarity](Cosine_Similarity) or [Inner Product](Inner_Product) to rank queries

It's a framework that defines:
- Term VSM: how documents and queries are represented (by terms they have)
- Similarity measure defined on this vector space
- also it has Document VSM: how terms are represented (terms are represented by documents where they are used) - but it's not very relevant for IR


### Set-Based
- Boolean Model: only exact match
- satisfies all the conditions of the query 
- hard to rank
- Extended Boolean Model: more flexible



## Probabilistic Relevance Models
[Probabilistic Retrieval Model](Probabilistic_Retrieval_Model)
- relevance = "what is the [probability](Probability) that document $D$ is relevant to the query $Q$?"
- Binary [Independence](Independence) Retrieval - classical probabilistic IR model, assumes term independence 
- it's sort of "[Naive Bayes Classifier](Naive_Bayes_Classifier)" for IR
- BM25 Ranking Function is comparable with [TF-IDF](TF-IDF) weighting performance



## Probabilistic Inference Models
### Decision-Theoretic Retrieval Framework
- from Bayesian Decision Theory
- general risk miminization framework for IR


### Query Likelihood Retrieval Model
Query Likelihood scoring method
- use [Statistical Language Models](Statistical_Language_Models) for [NLP](NLP)
- Ponte, Jay M., and W. Bruce Croft. "A language modeling approach to information retrieval." 1998. [link](http://www.cs.unibo.it/~montesi/CBD/Articoli/LanguageModelApproachIR.pdf)




## Links
- http://comminfo.rutgers.edu/~aspoerri/InfoCrystal/Ch_2.html
- http://wwwhome.cs.utwente.nl/~hiemstra/papers/IRModelsTutorial-draft.pdf


## See Also

- [Vector Space Models](Vector_Space_Models)
- [Probabilistic Retrieval Model](Probabilistic_Retrieval_Model)
- [Statistical Language Models](Statistical_Language_Models)
- [TF-IDF](TF-IDF)

## Sources
- [Information Retrieval (UFRT)](Information_Retrieval_%28UFRT%29)
- Zhai, ChengXiang. "Statistical language models for information retrieval." 2008.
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
