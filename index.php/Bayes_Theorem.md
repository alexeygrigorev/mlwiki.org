---
layout: default
permalink: /Bayes_Theorem
tags:
- probability
title: Bayes Theorem
---
## Bayes Theorem

Let $H = \{H_1, H_2, ..., H_n\}$ form a complete group of events and $A$ can only occur when one of the $\{ H_i \}$ occurs.

We call events $H_1, H_2, ..., H_n$ *hypotheses*, since it is not known in advance which one will occur.

*Bayes Theorem* allows us to re-evaluate the probabilities of the hypotheses after the result of a trial becomes known, following which $A$ has occurred.

$$P(H_i | A) = \frac{P(H_i) P(A | H_i)}{P(H_1) P(A|H_1) + P(H_2) P(A|H_2) + ... + P(H_n) P(A|H_n)}$$

$P(H_i)$ is called the *prior probability*, $P(H_i\mid A)$ is the *posterior probability*.

### Derivation
- Suppose a trial has been conducted, as a result of which event $A$ has occurred.
- Let us find the conditional probabilities $P(H_1\mid A), P(H_2\mid A), ..., P(H_n\mid A)$
  - That is, the probabilities of the hypotheses, given that event $A$ has already occurred.
- For $P(H_1\mid A)$, by the multiplication theorem we have
  - $P(A H_1) = P(A) P(H_1 \mid A) = P(H_1) P(A \mid H_1)$
  - That is, $P(H_1 \mid A) = \frac{P(H_1) P(A \mid H_1)}{P(A)}$
- If we replace all $P(A)$ with the total probability formula, we get
  - $P(H_1 \mid A) = \frac{P(H_1) P(A \mid H_1)}{P(H_1) P(A\mid H_1) + P(H_2) P(A\mid H_2) + ... + P(H_n) P(A\mid H_n)}$
- Similarly for the other hypotheses. That is,
  - $P(H_i \mid A) = \frac{P(H_i) P(A \mid H_i)}{P(H_1) P(A\mid H_1) + P(H_2) P(A\mid H_2) + ... + P(H_n) P(A\mid H_n)}$

### Example 1
Each of three shooters can fire two shots. The hit probabilities are: $P(A_1) = 0.3$, $P(A_2) = 0.5$ and $P(A_3) = 0.8$. One of the shooters fired twice and missed both times. What is the probability that it was the first shooter?

- Let hypothesis $H_1$ be that the first shooter fired, $H_2$ that the second fired, and $H_3$ that the third fired.
- $P(H_1) = P(H_2) = P(H_3) = \frac{1}{3}$.
- $D$ - the shooter misses twice.
- $P(D\mid H_1) = 0.7 \cdot 0.7 = 0.49$
- $P(D\mid H_2) = 0.25$
- $P(D\mid H_3) = 0.04$

Then by Bayes' formula:
- $P(H_1\mid D) = 0.628$

### Example 2
In the first box there are 2 gold coins, in the second one gold and one silver, and in the third two silver coins. A coin is randomly selected and turns out to be gold. What is the probability that the second coin in the same box is also gold?

The second coin can only be gold in the first box, so we need to find the probability that the coin was drawn from the first box.

Let $H_1$ be the hypothesis that the coin was drawn from the first box, $H_2$ from the second, and $H_3$ from the third. Obviously, $P(H_1) = P(H_2) = P(H_3) = \frac{1}{3}$.

$D$ - the drawn coin is gold. Then $P(D\mid H_1) = 1$, $P(D\mid H_2) = 0.5$ and $P(D\mid H_3) = 0$.

We compute $P(H_1\mid D)$ using the formula $P(H_1\mid D) = \frac{ P(H_1) P(D\mid H_1) }{ \sum_{i=1}^{3} P(H_i) P(D\mid H_i) }$

- $P(H_1\mid D) = \cfrac{\frac{1}{3} \cdot 1}{\frac{1}{3} \cdot 1 + \frac{1}{3} \cdot 0.5 + \frac{1}{3} \cdot 0} = \cfrac{2}{3}$

With prior 0.01 almost all positives are false: 0.05 * 0.99 = 0.0495 against 0.99 * 0.01 = 0.0099 true ones, so the posterior is 0.0099 / 0.0594 = 0.1667.

{% include bayes-calculator.html title="Bayes Calculator" %}

## Properties
- posterior is proportional to prior times likelihood: $P(H_i \mid A) \propto P(H_i) \, P(A \mid H_i)$, the denominator is the same for all hypotheses
- the posteriors over a complete group of hypotheses sum to $1$
- with equal priors the posterior order is the likelihood order
- the posterior of one update can be used as the prior for the next one, when new data arrives
- if $P(A \mid H_i) = 0$, then $P(H_i \mid A) = 0$ whatever the prior was, as long as it was not $1$


## Applications
- medical testing: from the sensitivity of a test and the prior probability of a disease to the probability of the disease given a positive result
- the [Naive Bayes classifier](Naive_Bayes_on_Apache_Flink): classify a document by comparing the posteriors of the classes
- spam filtering: the class is "spam" or "not spam", the evidence is the words of the message
- [Document Classification](Document_Classification) and other classifiers built on conditional probabilities


## See also
- [Conditional Probability](Conditional_Probability)
- [Law of Total Probability](Law_of_Total_Probability)

## Sources
- Gmurman V.E., Probability Theory and Mathematical Statistics -- 9th edition. Moscow: Vyssh. shk., 2003.
- [Lecture notes on probability theory and mathematical statistics](http://www.dropbox.com/s/j9yxtvkd0ns5eot/Probability_and_Statistics_exams_c.pdf#13)
