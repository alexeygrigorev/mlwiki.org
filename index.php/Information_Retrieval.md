---
layout: default
permalink: /Information_Retrieval
tags:
- information-retrieval
- nlp
title: Information Retrieval
last_updated: 2026-12-25
---
## Information Retrieval
Information Retrieval is about quickly finding materials in a large collection of [unstructured data](Types_of_Data)
- IR is theories, principles and algorithms to find relevant information for a collection of unstructured data - usually text data


### Information Retrieval System
IR system:
- A user of an Information Retrieval system has some information need which he wants to satisfy by sending it a query
- The system returns a list of results ranked by relevance
- <img src="/assets/images/habrastorage/ed75b03538e34051afb9a998ee5b4567.png" alt="Image">


So, 
- general goal of IR systems: rank relevant items much higher than non-relevant
- to do it, the items must be scored, and it's done with a retrieval function


### IR Problem
Problem: 
- we have a large [data collection](Data_Collection) of unstructured data
- user interacts with the collection by sending a query
- we find some results, but in what order should they be presented? 

The *central problem* of IR is ranking  elements of the collection according to relevance for a user query


Text IR:
- Most common usecase for IR systems is finding something in textual data
- the *goal* of textual IR system is to retrieve most relevant documents for the user


Basic formulation:
- Given a collection $C = \{d_1, d_2, \ ... \ , d_N \}$ and a query $q \in Q$ 
- IR system given $q$ returns a ranked list of *relevant* documents from $C$ 
- documents are *relevant* when they contain information that the user looks for 
e.g. they contain the answer to the query 



### Relevancy
*Retrieval function* is a scoring function that's used to rank documents 
- retrieval function is based on a [retrieval model](Information_Retrieval_Models)
- Retrieval Model defines the notion of relevance and makes it possible to rank the documents 


Information Retrieval Models:
- the model should be able to represent both objects in the collection and the queries 
- for documents the most popular one is [Vector Space Model](Vector_Space_Model)
- but there are other Information Retrieval Models: e.g. [Probabilistic Retrieval Model](Probabilistic_Retrieval_Model)
- the models themselves are in [Information Retrieval Models](Information_Retrieval_Models)



Given the model we define a retrieval function $s$ 
- $s: Q \times C \to \mathbb R$ 
- it takes a query and and a document form $C$ and returns a rank value: some real number
- we can apply $s$ to all documents in $C$ to rank them 


Which documents are relevant?
- in the Vector Space Model
- assumption: relevance of a document $d$ w.r.t. to a query $q$ correlated with similarity between query and document:
- So can use some [similarity function](Similarity_Functions) $\text{similarity}(d, q)$ to find if  a document is relevant
- so the retrieval function can be a similarity function, and you'll just need to sort all documents in $C$ by their similarity to $q$





## Retrieval Process
<img src="/assets/images/habrastorage/4b9a9b1a60d041b2b4dfeca4b7989586.png" alt="Image">
- source: [Information Retrieval (UFRT)](Information_Retrieval_%28UFRT%29)  L01-introduction.pdf


The retrieval consists of several phases:
- offline:
  - collection preparation
  - parse documents
  - build [Inverted Index](Inverted_Index): index the documents so they can be retrieved faster
- online:
  - query preparation (parse the query)
  - find relevant documents and rand them according to the relevance score


Plus, the ranking may account user's preferences: 
- To make the results better
- To personalize the output 
- Also we may want to account for user feedback


### Evaluation
How to evaluate an IR system? 
- use an IR test collection which consists of:
- documents 
- queries 
- and know relevance of each query for each document


Given a test collection, the quality of an IR system is evaluated with:
- [Precision and Recall](Precision_and_Recall)
- Precision: % of relevant documents in the result
- Recall: % of retrieved relevant documents

Definitions:
- If $X \subseteq C$ is the output of the IR system and $Y \subseteq C$ is the list of all relevant documents
- then $P = \cfrac{\vert X \cap Y \vert}{\vert X \vert}$ and $R = \cfrac{\vert X \cap Y \vert}{\vert Y \vert}$

## [Document Clustering](Document_Clustering) for IR
Ranked list is not the only way of presenting the retrieval results to the user
- the results can also be clustered 
- so we want to present internal relationships between documents to IR user when outputting the result
- [Scatter/Gather](Scatter_Gather), a variant of [K-Means](K-Means) for documents - first popular IR clustering technique, used for clustering web search results


There are two ways to cluster the results:
- search-result clustering (post-retrieval [document clustering](Document_Clustering))
- pre-retrieval document clustering 


Pre-retrieval 
- Lingo: use Matrix Decomposition techniques to produce low-dimensional basis for the document space
- these base vectors can be interpreted as semantic vectors of the space 
- find clustering using [SVD](SVD) or [Non-Negative Matrix Factorization](Non-Negative_Matrix_Factorization)



## Try it

- 4 small documents, one query
- for every term we compute tf-idf
- then the documents are sorted by cosine similarity to the query

{% include tfidf-explorer.html mode="tfidf" title="TF-IDF Explorer" %}

## Worked Example
vocabulary: cat, dog, bird. documents are just term counts:
- $d_1 = [2, 1, 0]$ - cat twice, dog once
- $d_2 = [0, 1, 2]$ - dog once, bird twice
- query $q = [1, 1, 0]$ - cat and dog
cosine similarity with the query:
- for $d_1$: $(2 \cdot 1 + 1 \cdot 1) / (\sqrt{5} \cdot \sqrt{2}) = 3 / \sqrt{10} = 0.949$
- for $d_2$: $(0 \cdot 1 + 1 \cdot 1) / (\sqrt{5} \cdot \sqrt{2}) = 1 / \sqrt{10} = 0.316$
so $d_1$ is ranked first, $d_2$ second - $d_1$ shares both query terms with the query, $d_2$ only one


## Variants and Models
the retrieval function comes from a retrieval model, and there are several:
- [Vector Space Model](Vector_Space_Model) - documents and the query are vectors, rank by similarity
- [Probabilistic Retrieval Model](Probabilistic_Retrieval_Model) - rank by the probability that the document is relevant to the query
- boolean model - a document either matches the query or not, there is no ranking at all
more in [Information Retrieval Models](Information_Retrieval_Models)


## Applications
- a search engine is exactly this: query in, ranked pages out
- libraries, archives - same problem, smaller collection
- question answering systems usually do retrieval first and only then look for the answer in what was retrieved


## See Also
- Vector Space Model
- TF-IDF
- Inverted Index
- Document Classification


## Sources
- Information Retrieval (UFRT)
- Zhai, ChengXiang. "[Statistical language models](Statistical_Language_Models) for information retrieval." 2008.
- http://datascience.stackexchange.com/questions/1106/how-to-build-a-textual-search-engine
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
