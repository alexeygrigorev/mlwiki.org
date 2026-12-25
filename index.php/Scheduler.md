---
layout: default
permalink: /Scheduler
tags:
- concurrency
- database-systems-architecture
title: Scheduler
---
## Scheduler
The *Transaction Manager* is a component of a [Database](Database#classical-dbms-architecture) that issues read and write requests to the *scheduler*.

The *scheduler* determines the order of execution of these requests
- Given some transactions,  
- Find a [conflict-serializable schedule](Serializable_Schedule) to execute them

<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/transaction-manager.png" alt="Image">

Problem:
- Read/Write requests arrive continuously and the scheduler never knows the whole transaction
- it also may be a long running transaction 

$\Rightarrow$ the scheduler has to construct the schedule dynamically by
- allowing some read/write requests 
- blocking others 
- restarting some transactions when necessary
- all to ensure that the resulting schedule is conflict-serializable

There are many schedulers:

Serializable Level of Isolation
- [Lock-Based Scheduler](Lock-Based_Scheduler)
- [Timestamp-Based Scheduler](Timestamp-Based_Scheduler)
- [Validation-Based Scheduler](Validation-Based_Scheduler)


## Worked example
- $T_1$: $r_1(x)$, $w_1(x)$; $T_2$: $w_2(x)$
- arrival order: $r_1(x)$, $w_2(x)$, $w_1(x)$
- $r_1(x)$ vs $w_2(x)$ => $T_1 \to T_2$; $w_2(x)$ vs $w_1(x)$ => $T_2 \to T_1$
- cycle in the precedence graph => not conflict-serializable
- scheduler has to prevent it, e.g. delay $w_2(x)$ till $T_1$ ends => serial order $T_1, T_2$

## Properties / guarantees
- conflict-serializable schedules only => result as in some serial execution
- decisions online, per request: rest of the transaction unknown


## See also
- [Lock-Based Scheduler](Lock-Based_Scheduler)
- [Timestamp-Based Scheduler](Timestamp-Based_Scheduler)
- [Validation-Based Scheduler](Validation-Based_Scheduler)
- [Serializable Schedule](Serializable_Schedule)


## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
