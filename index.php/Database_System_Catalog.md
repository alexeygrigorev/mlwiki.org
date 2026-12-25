---
layout: default
permalink: /Database_System_Catalog
tags:
- database-systems-architecture
title: Database System Catalog
---
## Database System Catalog
To estimate a cost of [Physical operators](Physical_Operators_%28databases%29) in a DBMS we use the following [statistics](Statistics):
- $B(R)$ - # of blocks that relation $R$ holds
- $T(R)$ - # of tuples in $R$
  - typically can be used to calculate $B(R)$ when we know how many bytes we have per block
- $V(R, A_1, ..., A_n) = \vert  \delta \pi_{A_1, ..., A_n} (R)  \vert$ - # of distinct values

This statistics in DBMS is a *system catalog*
- they are regularly collected (when needed, scheduled, etc) 
- and regularly revisited 
- note that this data is kept only for base relations, not for subresults of a query
 |
## Statistics
For base relations we typically have some [Histogram](Histogram)s that show how values are distributed

### [Equal-Width Histogram](Data_Discretization#equal-width-partitioning)
- In this type of histograms the values are grouped in equal-width buckets
- We assume that the values are distributed uniformly within there buckets 

Example 

|   range   |  [1, 10)   |  [11, 20)  |  [21, 30)  |  [31, 40)  |  [41, 50)  ||   # of tuples   |  50  |  2000  |  2000  |  3000  |  2950  |



## Applications
The optimizer lives on the catalog, sizes of tables, histograms of columns, that is what its cost estimates are made of. The DBMS itself needs the catalog to check a query, does this table exist, does it have this column. And the administrator looks into the catalog when he wants to know what is in his system.

## See Also
- Physical Operators (databases)
- [Data Discretization](Data_Discretization)

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
- [Database](Database) Systems: The Complete Book (2nd edition) by H. Garcia-Molina, J. D. Ullman, and J. Widom
