---
layout: default
permalink: /Database_Transaction_Log
tags:
- database-systems-architecture
title: Database Transaction Log
---
## Database Transaction Log
A way to ensure [atomicity](Atomicity_%28databases%29), [consistency](Consistency_%28databases%29) and [durability](Durability_%28databases%29) in [Database](Database)s
- Important for [Crash Recovery](Crash_Recovery)

### Types of Loggings
- [Undo Logging](Undo_Logging)
- [Redo Logging](Redo_Logging)
- [Undo/Redo Logging](Undo_Redo_Logging)


## Exercises
<!-- Main: Database Transaction Log Exercises -->


## How it works
For every change there is a log record, and the record must be on disk before the changed data may be written to disk, that is write-ahead logging. After a crash the recovery reads the log from the start, transactions with a commit record keep their changes or get them redone, and transactions without a commit record are undone.

## Worked example
T moves 100 from A to B, A is 500 and B is 300. The log gets a start record, then the record for A going from 500 to 400, then the record for B going from 300 to 400, and at the end the commit record. Crash before the commit record and A goes back to 500, crash after it and the new values stay.

## Applications
Crash recovery is the main application, and besides that the log is shipped to other machines for replication, and together with a backup it gives point in time recovery.

## See also
- [Undo Logging](Undo_Logging)
- [Redo Logging](Redo_Logging)
- [Undo/Redo Logging](Undo_Redo_Logging)
- [Crash Recovery](Crash_Recovery)

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
