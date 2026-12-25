---
layout: default
permalink: /Two-Phase_Commit
tags:
- database-systems-architecture
- distributed-systems
title: Two-Phase Commit
---
## Two-Phase Commit
A way to ensure [consistency](Consistency_(databases)) in a [distributed system](Distributed_Databases)


## Two Phases
; Phase 1
- coordinator sends "prepare to commit" message
- subordinates make sure they can do that no matter what happens 
- write the action to a [Database Transaction Log](Database_Transaction_Log) to tolerate failures
- subordinates reply with "ready to commit" message

; Phase 2
- if all ready, send "commit"
- if anyone fails, send "abort"


## Example
<img src="https://raw.github.com/alexeygrigorev/ulb-adb-project-couchbd/master/report/images/two-phase-commit.png" alt="Image">

1. Coordinator: update
1. Coordinator: prepare to commit
1. Subordinate: write to log
1. Subordinate: say "ready"
1. Coordinator: commit


## Properties / guarantees
- atomicity: either all subordinates commit the transaction, or none of them
  - because "commit" is sent only when everybody answered "ready", and "ready" means: the update is already in the [log](Database_Transaction_Log), commit is possible at any moment later
- durability of the decision is via the logs, not via memory

## Trade-offs
- the protocol is blocking: coordinator crashes in the middle => subordinates with "ready" votes wait with locks taken, they cannot abort or commit on their own
- latency: prepare round + decision round for each transaction


## See also
- [ACID](ACID): [Consistency (databases)](Consistency_%28databases%29) and [Durability (databases)](Durability_%28databases%29)

## Sources
- [Introduction to Data Science (coursera)](Introduction_to_Data_Science_%28coursera%29)
