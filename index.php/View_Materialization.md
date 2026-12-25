---
layout: default
permalink: /View_Materialization
tags:
- databases
title: View Materialization
---

## View Materialization

A materialized view is a view that is stored. A normal view is only a query, it is computed when somebody reads it, and a materialized view is computed once and the result is put in a table, which makes reading fast and makes writing slower, because the stored result has to follow the changes in the base tables.


## Keeping Up-to-Date
Usually is done with [triggers](Active_Databases)

Two basic strategies:
- refresh - drop and re-create again 
  - simple, but expensive 
- incremental 
  - compute positive and negative changes and apply to the view
  - can be very complex



## Worked example
A view over the orders table, total quantity per product. A has orders of 2, 3 and 5, that makes 10. B has 4 and 1, that makes 5. The materialized view is a table with these two rows. It is fast to read, and it is stale as soon as a new order comes in, a new order of 6 for B means the 5 has to become 11.

## Applications
Data warehouses are full of materialized views, the aggregations for the reports are precomputed at night and read during the day. Also replication into a different shape, for one application that needs the data differently than it is stored.

## See also
- [Data Warehouse](Data_Warehouse)
- [Active Databases](Active_Databases)

## Sources
- [Advanced Databases (ULB)](Advanced_Databases_%28ULB%29)
