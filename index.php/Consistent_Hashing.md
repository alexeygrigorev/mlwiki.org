---
layout: default
permalink: /Consistent_Hashing
tags:
- algorithms
- database-systems-architecture
- distributed-systems
title: Consistent Hashing
---
## Consistent [Hashing](Hash_Function)
To scale incrementally, [Distributed Databases](Distributed_Databases) need a mechanism to dynamically partition over a set of nodes. Consistent Hashing is one of them: it allows to distribute load across several nodes. 


### "Regular" hashing
- need assign  $M$ data keys to $N$ servers 
- assign each key to server number $k \text{ mod } N$

What happens if we increase a number of serves from $N$ to $2N$?
Every existent key will have to be remapped.


### Consistent Hashing approach
- In *consistent hashing* a [hash function](Hash_Function) is viewed as a ring: largest hash values wrap around to smallest
- The ring is divided onto $N$ regions ($N$ - number of servers)
- Each server has its own key region (its "position" on the ring)
- $\Rightarrow$ adding or removing a node affects only direct neighbors


<img src="https://raw.github.com/alexeygrigorev/ulb-adb-project-couchbd/master/report/images/consistent-hashing-1.png" alt="Image">


for example
- the key region for 2nd server is the area between 1 and 2
- and only 2 is responsible for keys in that region

Suppose we want to add a new server
- we just pick some area
- and divide it on 2 parts
- and then assign the new server one of these two
- the keys that happen to be in that region are moved to the new server


<img src="https://raw.github.com/alexeygrigorev/ulb-adb-project-couchbd/master/report/images/consistent-hashing-2.png" alt="Image">


So routing is simple in this schema:
- each server knows the key range which it manages 
- so we can route the request to the server that is closes to the key we're looking for 


### Virtual Nodes
There are some challenges with this basic approach
- random position assignment may lead to non-uniform data/load [distribution](Distributions)
- heterogeneity is performance is assumed (that is, we assume that all the servers have same performance)

A variant of Consistent Hashing algorithm addresses this issue:
- instead of mapping a single node to the ring, 
- each node gets multiple points there 
- so each node has several *virtual nodes*

A virtual node looks like a single node, but it refers to the real node. 


Advantages
- if a node becomes unavailable, the load is distributes across the remained nodes uniformly (not just the closest neighbor gets all the load)
- and when a new node is added, it gets roughly equivalent amount of load from each node
- number of virtual nodes is chosen  based on the capabilities of a node


Calculator below. Set the nodes, the keys and the virtual nodes per node. See the share of keys on each node and the keys that move when a node is added.

{% include quorum-calculator.html mode="hashing" title="Consistent Hashing Calculator" %}

## Worked example
- ring 0..99: $S_1 = 10$, $S_2 = 40$, $S_3 = 75$
- key -> 1st server at / after the key; $> 75$ -> wrap to $S_1$
- 5 -> $S_1$, 20 -> $S_2$, 50 -> $S_3$, 80 -> $S_1$, 95 -> $S_1$
- new server $S_4 = 60$: 50 moves $S_3 \to S_4$, others stay
- cf. $k \bmod N$: $N$ 3 -> 4 remaps most keys

## Properties / guarantees
- add / remove: $\approx 1/N$ of keys move (one segment)
- no directory: owner = computed from the ring

## Trade-offs
- segments of unequal size => load is uneven; virtual nodes against it, at the price of more ring entries


## See also
- [Distributed Databases](Distributed_Databases)
- [Hash Function](Hash_Function)
- [Replication](Replication)


## Sources
- [Introduction to Data Science (coursera)](Introduction_to_Data_Science_%28coursera%29)
- Amazon's Dynamo paper [link](http://s3.amazonaws.com/AllThingsDistributed/sosp/amazon-dynamo-sosp2007.pdf)
