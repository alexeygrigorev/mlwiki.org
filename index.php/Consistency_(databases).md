---
layout: default
permalink: /Consistency_(databases)
tags:
- databases
- distributed-systems
title: Consistency (databases)
---
## Consistency
For [databases](Database), *consistency* means satisfying integrity constraints, which are about the correctness of the data in a database. So a database is *consistent* if all its constraint are satisfied. 

### Integrity Constraints
Some of the integrity constraints are: 
- entity integrity constraint (a primary key cannot be null)
- referential integrity constraint (if a tuple $X$ in one relation refers to some other tuple $Y$ in another relation, $Y$ must always exist in that relation)

Examples of predicates that must hold:
- $x$ is a key of relation $R$ 
- Functional Dependency $x \to y$ holds in $R$ 
- domain($x$) = {Red, Green, Blue} - the only allowed values
- no employee should make more than twice average salary (achieved with triggers in [Active Databases](Active_Databases))

In a database to specify if data is valid we use constraints. 


## Transaction Constraints
Transaction Consistency
- essentially involve two database states: the old state (before $T$) and the new state (after $T$)
- but *always* maintaining a database in a consistent state is impossible 

Example:
- we have $n$ accounts in a bank: $a_1, ..., a_n$
- suppose that we store the total sum somewhere in the database
- constraint: $a_1 + ... + a_n = \text{TOTAL}$
- but during a transaction the database may be in inconsistent state 
- transaction: deposit 100 USD to $a_2$
- to do that we need:
  - update $a_2: a_2 \leftarrow a_2 + 100$
  - (at this moment the constraint is not satisfied)
  - update TOTAL: $\text{TOTAL} \leftarrow \text{TOTAL} + 100$
- so during the transaction we'll have a state in which the DB is not consistent

We can define a *transaction* as a sequence of updates on the database. 
- It *preserves consistency* if executing it brings a database from one consistent state to another. 
- The database doesn't have to be consistent during the transaction.  
- For transactions, consistency is the letter "C" in the [ACID](ACID).
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/transaction-consistency.png" alt="Image">
- And a transaction should happen in [Isolation](Isolation_%28databases%29) (Letter "I" in ACID)


### [Crash Recovery](Crash_Recovery)
But what if during the execution of a transaction a crash occurs?
- if we take no action the database will be left in an inconsistent state 
- main techniques: [Database Transaction Log](Database_Transaction_Log)s
  - [Undo Logging](Undo_Logging), [Redo Logging](Redo_Logging), [Undo/Redo Logging](Undo_Redo_Logging)


## Consistency Models
For [Distributed Databases](Distributed_Databases) maintaining consistency is harder. Consistency models determine rules for *visibility* and *order* of updates.

### Strict Consistency
- every replica sees every update in the same order 
- all reads return the most up-to-date data no matter what replica is asked 
- need to employ some techniques for commit propagation, for example, [Two-Phase Commit](Two-Phase_Commit) 
- according to the [CAP Theorem](CAP_Theorem), cannot achieve strict consistency at the same time with partition-tolerance

### [Eventual Consistency](Eventual_Consistency)
- order in which updates received is important
- as $t \to \infty$ all readers will see the writes
- but updates are not atomic as in case of Strict Consistency 

### Weak Consistency
- every replica will see updates
- but there's no guarantee on the order

in this case later updates may be overwritten by earlier ones because they arrived later


For N = 5, R = 2, W = 2: R + W = 4 is not > 5, and the stale-read probability is C(3, 2) / C(5, 2) = 3 / 10 = 0.3. For R = 3, W = 3 it is 0, because R + W = 6 > 5.

{% include quorum-calculator.html mode="quorum" title="Quorum Calculator" %}

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
- [Design Patterns for Distributed Nonrelational Databases](http://www.slideshare.net/guestdfd1ec/design-patterns-for-distributed-nonrelational-databases)
- [Consistency and availability in Amazon's Dynamo](http://the-paper-trail.org/blog/consistency-and-availability-in-amazons-dynamo/)

## See also
- [BASE](BASE) - weaker alternative to ACID
- the CAP Theorem
