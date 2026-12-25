---
layout: default
permalink: /Lift_(Data_Mining)
tags:
- rule-mining
title: Lift (Data Mining)
description: "Lift is an interestness measure in rule mining: it compares the observed co-occurrence of a rule's two sides with what independence would predict. Above 1 means a positive association."
last_updated: 2026-09-23
---
## Lift ([Data Mining](Data_Mining))
Lift is an interestness measure used in [Rule Mining](Rule_Mining)
- for mining more relevant [association rules](Association_Rule_Mining)


Lift:
- for a rule $X \to Y$ with $\text{supp}(X) \ne 0$ and $\text{supp}(Y) \ne 0$
- $\text{lift}(X \to Y) = \cfrac{\text{supp}(X \to Y)}{\text{supp}(X) \cdot \text{supp}(Y)}$
- since $\text{conf}(X \to Y) = \cfrac{\text{supp}(X \to Y)}{\text{supp}(X)}$, can rewrite the formula as
- $\text{lift}(X \to Y) = \cfrac{\text{conf}(X \to Y)}{\text{supp}(Y)}$


### Properties
- $\text{lift}(X \to Y) \ne 0$ 
- $\text{conf}(X \to Y) \in [0, 1]$, and $\text{supp}(Y) \in [0, 1]$
- so $\text{lift}(X \to Y) \in (0, +\infty)$


### Example
Consider this dataset $D$:
- $T_1 = ABCD, T_2 = ADE, T_3 = BDE, T_4 = E$

Lift:
- $\text{lift}(A \to \varnothing) = 1 / 1 = 1$ (everything gives 0, so it's not interesting)
- $\text{lift}(A \to B) = 0.5 / 0.5 = 1$ ($A$ and $B$ are independent, so nothing interesting)
- $\text{lift}(A \to BC) = 0.5 / 0.24 = 2$
- so lift is 1 when two items are independent, and higher when there's some [correlation](Correlation) between them


## See Also

- [Cumulative Gain Chart](Cumulative_Gain_Chart)
- [ROC Analysis](ROC_Analysis)
- [Data Mining](Data_Mining)

## Sources
- [Data Mining (UFRT)](Data_Mining_%28UFRT%29)
- http://en.wikipedia.org/wiki/Lift_(data_mining)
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
