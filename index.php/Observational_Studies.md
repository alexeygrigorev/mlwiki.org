---
layout: default
permalink: /Observational_Studies
tags:
- statistics
title: Observational Studies
last_updated: 2026-12-25
---
## Observation Studies
There are two types of [Data Collection](Data_Collection)
- Observation Studies and [Statistical Experiment](Statistical_Experiment)s

In *Observation Studies* we observe existing characteristics of a subset of individuals in a population
- typically done via surveys, by following smb, etc
- this method doesn't directly interfere with how the data appear (in contrast to Statistical Experiments)


the goal is to
- draw conclusions about the population or 
- find differences between 2 or more groups or
- find out about the relationships between variables


### Types
- Prospective Study 
  - collect the data as an event unfolds
- Retrospective Study
  - use the data of some event that already took place 


## Finding Relationships
[Types of variables](Types_of_Variables): 
- outcome - the variables of our interest
- explanatory - the variables that are used to analyze and explain the outcome


### Types of Relationships
The relationships between the explanatory variable and the outcome
- *independent*: there is no association between the variables
- *association*: the variables are dependent, but it's not clear what kind of relationship there is
  - *causes*: changes in the explanatory variables case the outcome to change 
  - *reverse causation*: changes in outcome cause the explanatory variable to change
  - *coincidence*: just pure chance
  - *common cause*: some other variable causes both the explanatory variables and the outcome to change (see also [Confounding Variables](Confounding_Variables))


### Correlation and Causation
- with this type of studies it is possible to find association relationship between the variables
- but it's not possible to show the causation here - need to run a controlled Statistical Experiment for that 
- beware of Confounding Variables


Example
- Suppose we run a sunscreen study and collected some data
- We saw that the more sunscreen is used, the more chances to have skin cancer 
- does sunscreen causes the cancer? 
- cannot say it here because the study is observational - we didn't run a controlled Statistical Experiment to make sure there are no other variables that might have caused it
- e.g. in this case  we don't see the exposure to sun - it's correlated with both sunscreen and cancer variables
  - this is a Confounding Variable that is likely to have caused the effect


## Properties

- no assignment by the researcher: groups form by themselves
- association: measurable. causation: no, not from this alone
- main threat: confounding variables

## Applications

- epidemiology: randomization unethical here (smoking etc.)
- market research: surveys, purchase records
- cohorts: same people, followed over time

## See Also

- [Statistical Experiment](Statistical_Experiment)
- [Data Collection](Data_Collection)
- [Confounding Variables](Confounding_Variables)
- [Lurking Variables](Lurking_Variables)


## Sources
- [Statistics: Making Sense of Data (coursera)](Statistics__Making_Sense_of_Data_%28coursera%29)
- [OpenIntro Statistics (book)](OpenIntro_Statistics_%28book%29)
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
