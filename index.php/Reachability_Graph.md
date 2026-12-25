---
layout: default
permalink: /Reachability_Graph
tags:
- business-process-management
- graphs
- petri-nets
title: Reachability Graph
last_updated: 2026-09-23
---
## Reachability Graph
This is a way of representing the states of [Petri Nets](Petri_Nets)


A marking $M$ is reachable from the initial marking $M_0$ 
- $\iff M_0 \to^* M$
- i.e. there exists a firing sequence that brings us from the initial state of a [petri net](Petri_Net) to a state that corresponds to $M_0$


In a *reachability graph* of a petri net $N = (P, T, F)$
- nodes correspond to reachable markings 
- edges correspond to the relation $\to$

There can be several notations for markings:
- first one: $(n_1, n_2, ..., n_m)$ corresponds to the number of elements in the places $(p_1, ..., p_m)$ respectively
- second one: $[p_1^{n_1}, ..., p_m^{n_m}]$ where $n_i$ is the number of times $p_i$ appears
  - if $p_i$ appears zero times, we don't show it in the marking

Consider this example:
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/bpm/pn/workflow-nets-reachability.png" alt="Image">
- so a reachability graph shows all possible states (markings) that you can reach by triggering transitions that are enabled
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/bpm/pn/workflow-nets-reachability2.png" alt="Image">  
- the [graph](Graph) above is the reachability graph with different notation

There are some desirable properties for the [Workflow Nets](Workflow_Nets)
- we want to be able to decide on them 
- reachability graphs can be used for that 


### [Coverability Graph](Coverability_Graph)
This is a similar notion for expressing states of Workflow Nets
- but unlike Reachability Graph it can be finite for unbounded nets 
- yet in many cases less expressive



## Examples
### Example 1
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/bpm/pn/workflow-nets-livelock2-rg.png" alt="Image"> 
- it is a reachability graph for 
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/bpm/pn/workflow-nets-livelock2.png" alt="Image">
- we see that two nodes are not connected: it's clearly a problem


## See Also

- [Petri Nets](Petri_Nets)
- [Coverability Graph](Coverability_Graph)
- [Workflow Nets](Workflow_Nets)

## Sources
- [Business Process Management (ULB)](Business_Process_Management_%28ULB%29)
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
