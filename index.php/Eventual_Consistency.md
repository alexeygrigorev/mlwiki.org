---
layout: default
permalink: /Eventual_Consistency
tags:
- databases
- distributed-systems
- nosql
title: Eventual Consistency
description: "Eventual consistency is a consistency model for replicated data: after an update, all replicas eventually converge to the same value, while reads may temporarily return stale data."
last_updated: 2026-12-25
---
## Eventual Consistency
Eventual consistency is a consistency model for replicated data: once an update is made, all replicas will eventually converge to the same value — but until the update has propagated, different replicas may return different (stale) values for the same item, and a read is not guaranteed to return the most recent write.

With $N$ replicas, a write quorum $W$ and a read quorum $R$: if $R + W > N$, reads and writes overlap and the system can be strongly consistent; eventual consistency chooses small quorums (often $W = R = 1$) so that writes stay fast and always available.

Example: $N = 3$, $W = 1$, $R = 1$. A *put* returns as soon as one replica has stored the new value; a *get* served by another replica can still return the old value until the update reaches it. Systems like Dynamo, MongoDB and CouchDB accept this and leave conflict resolution to the application (see Conflict Resolution below).

- In highly available systems it is very hard to keep replicas consistent, because they have to contact each other every time a write occurs (e.g. with [Two-Phase Commit](Two-Phase_Commit)) to preserve [consistency](Consistency_%28databases%29).
- During the time the replicas synchronize everybody should be prevented from writing 
- But that impacts availability, and to have high availability we have to sacrifice that (See the [CAP Theorem](CAP_Theorem))


Reasons for Eventual Consistency:
- need to insure high availability 
- need to always support updates (no matter what happens)


So, Eventual consistency is a Consistency Model in which
- Updates are propagated to replicas eventually, 
- not synchronously with the write 


That is, suppose we have two methods: *put* and *get*
- put call returns to the caller before the update is applied to all replicas
- but get may return no the most up-to-date object

And there are applications that can tolerate that.



## Conflict Resolution
Each modification is a new immutable version of data, which allows multiple versions to be present.
But branching of versions may happen (because of network failures, concurrent updates, etc), so there should be a way to resolve these conflicts.


Also it is important to keep the order in which updates appear 
- to capture causality between different objects: 
- we don't want to overwrite later updates by information in earlier updates when they arrive late. 
- For this mechanisms such as [Vector Clock](Vector_Clock) are used.
- when a client wants to update, it must specify the version it updates 


There are two design choices when dealing with conflicts: 
- who will handle the conflict?
- when it will be handled? 

### Who?
Data storage
- usually not a good option because it knows little about the data it stores 
- although might attempt to merge, for example, text data (like in version control systems)
- usually it means applying policies like "last write wins" to resolve conflicts

Application 
- it knows what data is stored
- so it decide how to resolve the conflict in the way best for it 

### When?
During writes 
- a write may be rejected if the storage is in conflict (while it waits for reconciliation)
- always read non-conflicting data
- (better availability for reads)

During reads
- always writable (better availability for writes)
- rejecting an update may lead to poor customer experience 
- so may read conflicting data, and ourselves have to read it back 



In many systems (Dynamo, MongoDB, [CouchDB](CouchDB)) conflicts are allowed and it is usually up to the application to resolve them, and then put the reconciled version back to the [database](Database). 


## Configurable Consistency
Suppose we have
- $R$ - minimum number of nodes that participate in a successful read
- $W$ - minimum number of nodes that participate is a successful write 
- $N$ - [replication](Replication) factor 


- if $R + W > N$ we can claim [consistency](Consistency_(databases))
- but $R + W < N$ means lower latency


## See Also

- [CAP Theorem](CAP_Theorem)
- [Consistency (databases)](Consistency_(databases))
- [Replication](Replication)
- [BASE](BASE)

## Sources
- [Introduction to Data Science (coursera)](Introduction_to_Data_Science_%28coursera%29)
- [Consistency and availability in Amazon's Dynamo](http://the-paper-trail.org/blog/consistency-and-availability-in-amazons-dynamo/)
- Amazon's Dynamo paper [link](http://s3.amazonaws.com/AllThingsDistributed/sosp/amazon-dynamo-sosp2007.pdf)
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
