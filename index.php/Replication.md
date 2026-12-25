---
layout: default
permalink: /Replication
tags:
- databases
- distributed-systems
title: Replication
---
## Replication
Replication is a process of updating the same information stored in [Distributed Databases](Distributed_Databases)
- so all servers have the up-to-date information

Strategies
- synchronized copies 
  - costly, often unnecessary
  - use [Two-Phase Commit](Two-Phase_Commit) or similar strategies
  - i.e. need asynchronous techniques for this 


## Asynchronous Replication
### Asymmetric Replication
Main idea:
- one primary copy where all changes are performed
- several secondary copies that do not accept writes - only reads 
- secondary copies are updated asynchronously with the primary one 

Modules
- capture module: monitors changes made to the primary copy
- application module: propagates changes to the secondary copies


### Symmetric Replication
- all copies accept updates 
- each can have both capture and application modules
- but simultaneous updates may cause loss of [consistency](Consistency_%28databases%29)
  - i.e. the copies may be inconsistent during some period of time 
- this leans to another notion of [consistency](Consistency_(databases)): [Eventual Consistency](Eventual_Consistency)


Examples
- withdrawal in an ATM 
  - not instant - it takes some time for changes to propagate to every [database](Database) 
  - so it's not consistent during some period of time until changes are eventually propagated
  - <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/ulb/adb/ad-replication-2.png" alt="Image">
- suppose we have a network
  - and in for one server the net goes down
  - this branch still continue working with database: updates are performed locally
  - when the network is restored, the changes are propagated
  - <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/ulb/adb/ad-replication.png" alt="Image">


## Ways of Replicating
### Replication with Triggers
In [Active Databases](Active_Databases) this can be done with triggers
- so we accumulate positive and negative changes into <code>PosDelta</code> and <code>NegDelta</code>
- then these deltas are applied to the secondary copies 


```sql
CREATE RULE Capture1 ON Primary
WHEN INSERTED
THEN INSERT INTO PosDelta (SELECT * FROM INSERTED)

CREATE RULE Capture2 ON Primary
WHEN DELETED
THEN INSERT INTO NegDelta (SELECT * FROM DELETED)

CREATE RULE Capture3 ON Primary
WHEN UPDATED
THEN INSERT INTO PosDelta (SELECT * FROM INSERTED);
	INSERT INTO NegDelta (SELECT * FROM DELETED);
```



### Replication with Logs
[Redo Logging](Redo_Logging) or [Undo/Redo Logging](Undo_Redo_Logging) mechanisms can be used to do that
- keep track on all committed changes
- eventually apply them to the secondary copies


## Properties / guarantees
Reasons for doing replication:
- reliability
- scaling
- load balancing


## Trade-offs
- sync (commit waits for $S$): no lost commits; $S$ down => commit blocked; latency = network round trip
- async ($S$ gets updates later, from the log): commit is local and fast; lag window => stale reads on $S$; $P$ dies in the window => committed updates never reach $S$
- $k$ copies: $k$ x storage, update is sent $k-1$ times


## See also
- [Distributed Databases](Distributed_Databases)
- [Eventual Consistency](Eventual_Consistency)
- [Consistency (databases)](Consistency_%28databases%29)


## Sources
- [Advanced Databases (ULB)](Advanced_Databases_%28ULB%29)
