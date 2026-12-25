---
layout: default
permalink: /Query_Processing
tags:
- database-systems-architecture
- relational-databases
title: Query Processing
---
## Query Processing Pipeline

Query processing is the sequence of steps a database system performs to answer a query written in a high level language such as SQL. The system translates the query into an internal form, rewrites it into a cheaper equivalent form, chooses a concrete plan for executing it, and then runs that plan on the stored data.
<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/query-processing-outline.png" alt="Image">

Steps:
1. [Translating SQL to Relational Algebra](Translating_SQL_to_Relational_Algebra)
1. [Logical Query Plan Optimization](Logical_Query_Plan_Optimization)
  - finding cheaper equivalent expression:
  - translating to [Conjunctive Query](Conjunctive_Query) and simplifying it
  - applying some heuristics (pushing selections and projections, etc)
1. [Physical Query Plan Optimization](Physical_Query_Plan_Optimization)
  - doing the cost-based assignment of [physical operators](Physical_Operators_%28databases%29)
  - assigning each node of Logical [Query Plan](Query_Plan) a physical operator
  - for that need to know [statistics](Statistics) from [Database System Catalog](Database_System_Catalog) 
1. execution engine - for that important things are:
  - [Physical Data Organization (databases)](Physical_Data_Organization_%28databases%29)
  - [Indexing (databases)](Indexing_%28databases%29)


## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
