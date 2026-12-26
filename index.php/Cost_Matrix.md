---
layout: default
permalink: /Cost_Matrix
tags:
- classifiers
- machine-learning
- model-performance-evaluation
title: Cost Matrix
---

## Cost Matrix
Used for comparing two different models
- A *cost matrix* is a [matrix](Matrix) of the following form:

|  | $y = +$ | $y = -$ | $h_\theta(x) = +$ | $C(+ \vert +)$ | $C(+ \vert -)$ |
|---|---|---|---|---|---|
| $h_\theta(x) = -$ | $C(- \vert +)$ | $C(- \vert -)$ |  |  |  |

In general case:
- $C(i \vert  j)$
- a cost of classifying an example of class $j$ as class $i$
- this way we can express that some mispredictions are very costly


### Example

|  | $y = +$ | $y = -$ | $h_\theta(x) = +$ | $C(+ \vert +) = -1$ | $C(+ \vert -) = 1$ |
|---|---|---|---|---|---|
| $h_\theta(x) = -$ | $C(- \vert +) = 100$ | $C(- \vert -) = 0$ |  |  |  |

- we put $C(- \vert  +) = 100$ because in this example false negatives are very costly
And assume we're comparing two classifiers $C_1$ and $C_2$
- below are their [Contingency Table](Contingency_Table)s

<table class="wikitable">
<tr>
<td>
| + stats of $C_1$ ||    |  $y = +$  |  $y = -$  |   $h_{C_1}(x) = +$  |  150  |  60 ||   $h_{C_1}(x) = -$  |  40  |  250 |
- $\text{acc}(C_1) = \cfrac{150+250}{150+40+60+250} = 80\%$
- $\text{cost}(C_1) = -1 \cdot 150 + 1 \cdot 60 + 100 \cdot 40 + 0 \cdot 250 = 3910$
</td>
<td>
| + stats of $C_2$ ||    |  $y = +$  |  $y = -$  |   $h_{C_2}(x) = +$  |  250  |  5 ||   $h_{C_2}(x) = -$  |  45  |  200 |
- $\text{acc}(C_2) = \cfrac{250+200}{250+45+5+200} = 90\%$
- $\text{cost}(C_2) = -1 \cdot 250 + 1 \cdot 5 + 100 \cdot 45 + 0 \cdot 200 = 4255$
</td>
</tr>
</table>

Selecting $C_1$
- because $C_1$ has lower cost: $\text{cost}(C_1) < \text{cost}(C_2)$
- even though $C_2$ has better accuracy: $\text{acc}(C_2) > \text{acc}(C_1)$ 


## Properties
- correct classifications can have zero or negative cost: in the example $C(+ \vert +) = -1$ is a gain, not a cost
- total cost of a classifier = sum over the cells: cost entry $\times$ count in the [Contingency Table](Contingency_Table) cell
- accuracy counts all errors equally, total cost does not: the classifier with higher accuracy can have higher cost (see the example: $C_2$)

## See also
- [Contingency Table](Contingency_Table)
- [Precision and Recall](Precision_and_Recall)
- [True Error of Model](True_Error_of_Model)

## Interactive

Put in TP, FP, FN and TN, and the cost of one FP and one FN. Total cost and cost per 1000 cases come out.

{% include metrics-explorer.html mode="confusion" cost=true title="Cost from a Confusion Matrix" %}


## Sources
- [Data Mining (UFRT)](Data_Mining_%28UFRT%29)
