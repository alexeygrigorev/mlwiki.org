---
layout: default
permalink: /Inverted_Index
tags:
- database-indexes
- information-retrieval
title: Inverted Index
last_updated: 2026-09-23
---
## Inverted Index

An inverted index: term -> list of documents with this term.
- normal index: document -> its terms
- inverted: query term -> matching documents directly

### Indexing for [Information Retrieval](Information_Retrieval)
In [Databases](Databases), [indexing](Indexing_%28databases%29) is needed to speed up queries
- want to avoid full table scan 
- same is true for [Information Retrieval](Information_Retrieval) and other [Text Mining](Text_Mining)/[NLP](NLP) tasks
- Inverted index is a way of achieving this, and it can be generalized to other forms of input, not just text


For IR
- index is a partial representation of a document that contains the most important information about the document
- usually want to find terms to index automatically 




## Inverted Index for Similarity Search
### General Idea
Idea:
- usually a document contains only a small portion of terms 
- so document vectors are very sparse
- typical [distance](Distance_Functions) is [cosine similarity](Cosine_Similarity) - it ignores zeros. for cosine to be non-zero, two docs need to share at least one term
- $D^T$ is the inverted index of the term-document [matrix](Matrix) $D$


This, to find docs similar to $d$:
- for each $w_i \in d$
  - let $D_i = \text{index}[w_i] - d$ be a set of documents that contain $w_i$ (except for $d$ itself)
- then take the union of all $D_i$
- calculate similarity only with documents from this union


Can be used in [Document Clustering](Document_Clustering) to speed up similarity computation


## Implementation
### Posting List
Build a dictionary: a "posting" list
- for each word we store ids of documents that have this word
- document are sorted by ids
- <img src="http://slidewiki.org/upload/media/images/29/509.png" alt="Image" />
- source of picture: [link](http://slidewiki.org/print/deck/339)
- sorting - because it's easier to take union: just merge the posting list 



## Worked example
documents:
- doc 1: "cat dog bird"
- doc 2: "dog bird"
- doc 3: "cat fish"

posting lists:
- bird: [1, 2]
- cat: [1, 3]
- dog: [1, 2]
- fish: [3]

query "cat" AND "dog": intersect [1, 3] with [1, 2] -> [1]. only doc 1

## Complexity
$t$ - total number of term occurrences in the collection

building:
- one pass over all documents
- $O(t)$ postings appended in total

lookup of one term:
- read its posting list, cost = length of the list

query with several terms:
- merge / intersect the posting lists of the terms
- cost = total length of these lists, not the size of the collection

space: one posting per term occurrence, $O(t)$ before compression

## Variants
- positional index: a posting also stores the positions of the term in the document. needed for phrase queries (terms next to each other)
- weighted postings: postings carry weights (e.g. tf-idf), so documents can be ranked, not only matched

## See also
- [Indexing (databases)](Indexing_%28databases%29)
- [TF-IDF](TF-IDF)
- [Hash Tables](Hash_Tables)

== Sources == 
- [Information Retrieval (UFRT)](Information_Retrieval_%28UFRT%29)
- Ertöz, Levent, Michael Steinbach, and Vipin Kumar. "Finding clusters of different sizes, shapes, and densities in noisy, high dimensional data." 2003. [link](http://static.msi.umn.edu/rreports/2003/73.pdf)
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
