---
layout: default
permalink: /Learning_to_Rank
tags:
- information-retrieval
- machine-learning
title: Learning to Rank
---

## Learning to Rank

Learning to rank: [Machine Learning](Machine_Learning) applied to ranking. The model learns a scoring function that orders items for a query (e.g. documents for a search query) so that relevant items come first. Training signal: relevance labels, or behavior data such as clicks (see below).

Learning to Rank for Information Retrieval
http://research.microsoft.com/en-us/people/tyliu/letor-tutorial-sigir08.pdf
(book in dropbox)

https://en.wikipedia.org/wiki/Learning_to_rank
see list of methods!

http://jmlr.org/proceedings/papers/v14/chapelle11a/chapelle11a.pdf 
Yahoo challenge overview

Learning to Rank

Talk:
https://www.youtube.com/watch?v=dKppAG0cdkM&index=21&list=PLq-odUc2x7i_-qsarQo7MNsrYz3rlXGMu

No need for labeling positive/negative - can use CTR, num of reposts, etc as a proxy for relevance

Do SVM on differences item_1 - item_2 -> +1/-1
no difference will result in 0 vector
positive difference indicates winner features
negative difference indicates loser features 

sample from pairs - don't have to use all of them

Then apply this model on the items themselves! not on the pairs 

Idea: positive weights for large winning features will lead to higher rank
negative weights for losing features will lead to lower rank

Evaluation: normalized discounted culative gain NDCG

## Worked example
query $q$; system returns docs with grades 2, 3, 0

- $\text{DCG} = \cfrac{2}{\log_2 2} + \cfrac{3}{\log_2 3} + \cfrac{0}{\log_2 4} = 3.89$
- ideal order (3, 2, 0): $\text{IDCG} = \cfrac{3}{\log_2 2} + \cfrac{2}{\log_2 3} = 4.26$
- $\text{NDCG} = 3.89 / 4.26 \approx 0.91$

cf. [NDCG](NDCG)

## See also
- [Information Retrieval](Information_Retrieval)
- [NDCG](NDCG)
