---
layout: default
permalink: /External_Merge_Sort
tags:
- algorithms
- database-systems-architecture
- sorting
title: External Merge Sort
---
## External Merge Sort
Full name: *External Memory Multi-Way [Merge Sort](Merge_Sort)*
- same idea as in in-memory Merge Sort, but extended to [Secondary Storage](Secondary_Storage)


## Algorithm
This is a multi-way algorithms. That is, the sorting of relation $R$ is done in several passes
- First Pass - in memory sorting 
- Second and onwards - merging

Notation:
- $R$ relation we want to sort
- $M$ - max # of blocks we can use in memory

### First Pass
1-st pass:
- read $M$ blocks
- sort all elements in memory with any sorting algorithm (say, Merge Sort or [Quick Sort](Quick_Sort))
- write sorted results back to disk 
- repeat for remaining blocks of $R$ until all are processed

After the first pass we have $\left\lceil \cfrac{B(R)}{M} \right\rceil $ sorted sub-results


### Second Pass
- Since we have $M$ available buffers, we can simultaneously process at most $M$ sorted sub-results from the previous pass 
- So we divide all sub-results into categories with $M$ sub-results in each 
- Since we have $M$ sub-results and $M$ blocks in each, each result of this pass should have $M \times M$ blocks
- After this pass we will have $\left \lceil \cfrac{B(R) / M}{M} \right\rceil  = \left \lceil \cfrac{B(R)}{M^2} \right\rceil$ sorted subresults 


2-nd pass:
- merge the first $M$ sublists to a single sublist of $M^2$ blocks
- by synchronous iteration 


### Synchronous Iteration
This is essentially the merging phase of Merge Sort

Algorithm:
- load block of $R$ to $N_R$, block of $S$ to $N_S$
- iterate over tuples $t_R \in N_R$ and $t_S \in N_S$ *synchronously*
  - if $t_R \geqslant t_S$
    - output $t_R$ 
    - move $t_R$ pointer to the next tuple in $R$ (load next block if needed)
  - if $t_R > t_S$
    - output $t_S$ 
    - move $t_S$ pointer to the next tuple in $S$ (load next block if needed)


### Third and Onwards Passes
- if needed - repeat the second pass again 
- until everything is sorted 


## Cost
- at each pass we read and write the entire relation once
- there are $P = \lceil \log_M B(R) \rceil$ passes
- so the total cost is $\underbrace{2 \times B(R)}_\text{1 read + 1 write} \times P =  2 \times B(R) \times \lceil \log_M B(R) \rceil$



## Worked example
A relation has 100 blocks, main memory can hold 10 blocks at a time.
- first pass: read chunks of 10 blocks, sort each chunk in memory, write it back - this produces 10 sorted runs of 10 blocks each
- second pass: merge the 10 runs - 9 blocks of memory are input buffers, one per run, and 1 block is the output buffer
- result: one sorted run of 100 blocks

2 passes in total, and each pass reads and writes every block once, so the cost is 2 x 2 x 100 = 400 block accesses.

## Applications
- sorting relations that do not fit in main memory, e.g. a query that asks for a large table ordered by some attribute
- removing duplicates
- as a building block of sort based joins and grouping

## See also
- Merge Sort
- [Physical Operators (databases)](Physical_Operators_%28databases%29)

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
- [Database](Database) Systems: The Complete Book (2nd edition) by H. Garcia-Molina, J. D. Ullman, and J. Widom
