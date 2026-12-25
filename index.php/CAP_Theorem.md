---
layout: default
permalink: /CAP_Theorem
tags:
- databases
- distributed-systems
- nosql
title: CAP Theorem
---
## CAP Theorem
*CAP* stands for [*C*onsistency](Consistency_%28databases%29), *A*vailability and *P*artition tolerance

### [Consistency](Consistency_%28databases%29)
In a consistent system values of any objects don't contradict each other
- Do all applications see the same data? 

### Availability
An available system is always usable
- If some nodes fail, does everything still works? 

### Partition Tolerance
If two parts of your system cannot communicate to each other, can they proceed on their own? 
- if not - sacrifice availability 
- if yes - you need to sacrifice consistency 

If a system is partition-tolerant, then it can continue to operate even in presence of failures


*Theorem:* It is impossible to implement a [distributed system](Distributed_Databases) which will have all three mentioned properties. Only 2 of the 3 is possible to achieve


## Choices
- Consequently, one of the 3 must be abandoned
- Different databases choose different options:


<img src="https://raw.github.com/alexeygrigorev/ulb-adb-project-couchbd/master/report/images/cap-triangle.png" alt="Image">


## Consistency and Availability
- But no Partition tolerance
- This is typically preferred by [RDBMSs](Relational_Databases) - which is why they usually don't offer scalability
- Easy to achieve [ACID](ACID) under C+A
- Need special algorithms to ensure consistency (like [Two-Phase Commit](Two-Phase_Commit))

## [Consistency](Consistency_%28databases%29) and Partition tolerance
- But no availability
- HBase chooses consistency and partitioning (no availability)

## Availability and Partition tolerance
- but no consistency|   Instead, they usually have [Eventual Consistency](Eventual_Consistency)
- historical example: DNS
- databases: Memcache, [CouchDB](CouchDB)

## Worked example
- one data item, copies on nodes A and B
1. client writes a new value to A: ok
2. network between A and B breaks: B still has the old value
3. another client reads the item from B

Two options only:
- B returns the old value: available + partition tolerant, but copies disagree, i.e. no consistency
- B refuses to answer until A is reachable: copies never disagree, but the read fails, i.e. no availability

A third option does not exist: B cannot return the new value, it never received it

## Trade-offs
- consistency given up during a partition => conflicts have to be resolved when the partition heals (version vectors, last-write-wins, ...); application code must tolerate stale reads
- availability given up during a partition => reasoning is simpler, but reads/writes fail while the network is broken, also on nodes which are still up


## See also
- [Consistency (databases)](Consistency_%28databases%29)
- [BASE](BASE)
- [Eventual Consistency](Eventual_Consistency)

## Sources
- [Introduction to Data Science (coursera)](Introduction_to_Data_Science_%28coursera%29)
