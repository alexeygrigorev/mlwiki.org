---
layout: default
permalink: /ACID
tags:
- databases
title: ACID
---
== ACID == 
ACID is an acronym that stands for 
- [*A*tomicity](Atomicity_%28databases%29)
- [*C*onsistency](Consistency_%28databases%29)
- [*I*solation](Isolation_%28databases%29)
- [*D*urability](Durability_%28databases%29)

ACID defines desirable properties for database transactions


## How it works
Each letter names one property, and the property pages describe them in detail:

- [Atomicity](Atomicity_%28databases%29): a transaction should be either executed completely - or not executed at all; if not executed - it takes database back to the consistent state it was before execution
- Consistency: a transaction *preserves consistency* if executing it brings a database from one consistent state to another
- [Isolation](Isolation_%28databases%29): while one transactions is running, no other transaction should see its intermediate results (which can be inconsistent)
- [Durability](Durability_%28databases%29): if a transaction has committed, then it should be permanently persisted on disk, even if a crash occurs


## Worked example
Transfer 100 from A to B, A = 500 and B = 300 before the transfer, A = 400 and B = 400 after it. A crash in the middle, after A was written but B was not, would leave A = 400 and B = 300, and the sum over the two accounts would drop from 800 to 700. Atomicity rules this out, the transaction is rolled back and A is 500 again. And once the transfer is committed, durability rules out losing it, after recovery A = 400 and B = 400 and the sum is 800 again.

## Applications
Banking and payments, booking of flights and hotel rooms, stock keeping in a warehouse, in general every place where many users update the same data at the same time and a crash must not leave the data in a wrong state.

## See also
- [Atomicity](Atomicity_%28databases%29)
- [Isolation](Isolation_%28databases%29)
- [Durability](Durability_%28databases%29)
- [Crash Recovery](Crash_Recovery)

## Sources
- http://www.articleworld.org/Database_consistency
