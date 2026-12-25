---
layout: default
permalink: /Secondary_Index
tags:
- database-indexes
- database-systems-architecture
title: Secondary Index
last_updated: 2026-09-23
---
## Secondary Index

A secondary index is an index on an attribute the file is *not* sorted by.
- the file is sorted by the primary key
- search by another attribute needs its own index
- copying and re-sorting the whole table for it is too expensive

What if we want to support efficient search by some other attribute (not one that is already indexed)
- then the file is not sequentially sorted by this other attribute (it's sorted on the pk)
- we can make a copy of the entire table - but it's too expensive

Index structures to do that are Secondary Indexes

### [Sparse Index](Sparse_Index)?
Doesn't make sense
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/secondary-sparse-no-sense.png" alt="Image">
- since the file is sorted by another key

### [Dense Index](Dense_Index)?
Idea: 
- build a [dense index](Dense_Index), sort it,
- construct [sparse index](Sparse_Index) on it
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/secondary-dense-sparse.png" alt="Image">


## Duplicates
### Just Repeat
Suppose we use Dense Index as our secondary index
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/secondary-dense-dups-1.png" alt="Image">
- Same is Option 1 from Dense Index (note that Option 2 will not work here - file is not ordered by this key)
- 10 occurs 3 times - may lead to waste of space
- may look innocent for integers, but often keys are strings

### Variable-Length Records
Another way is to use variable-length records
- now need to store the key value only once
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/secondary-dense-dups-2.png" alt="Image">
- problem now: need to support variable-length records (which is hard)

### Buckets of Pointers
We add one more level of indirection
- we have index on buckets
- buckets are pointers to the actual tuples

So now we have
1. Dense Index where each value is stored once
1. *Bucket list* where we have multiple occurrences
  - pointers to actual values 
  - should be sequential: i.e. ordered by the key
1. Actual blocks

Also saves space
 |Example
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/secondary-level-of-ind.png" alt="Image">
- index pointers point to the first occurrence of 10
- we read buckets down till there's no 10 anymore

This idea is used in [Buckets of Pointers](Buckets_of_Pointers)


## Operations
lookup: search the dense index -> follow pointer / bucket -> read records

insert: record into the file, entry (or pointer in the bucket) into the index

delete: record out of the file, entry / pointer out of the index. empty bucket is removed

## Complexity
$n$ - records, $k$ - records with the searched key

lookup:
- dense index search: $O(\log n)$
- then $k$ record accesses, each possibly a separate block (records are not stored together)

buckets of pointers: key stored once, read the bucket list, then the records

space: 1 entry per distinct key + 1 pointer per record

## Variants
- dense index with repeated keys: one entry per record (wastes space on long keys)
- variable-length records: key stored once, with a variable-length list of pointers
- buckets of pointers: key stored once, points to a bucket with the pointers. see [Buckets of Pointers](Buckets_of_Pointers)

## See also
- [Indexing (databases)](Indexing_%28databases%29)
- Sparse Index
- Dense Index

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
