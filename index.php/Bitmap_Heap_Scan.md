---
layout: default
permalink: /Bitmap_Heap_Scan
tags:
- database-indexes
- database-systems-architecture
title: Bitmap Heap Scan
---

## Bitmap Heap Scan

Bitmap heap scan - reading the rows of an unclustered index:
- not pointer by pointer (page order jumps around, pages get re-read)
- first all pointers into a bitmap of pages, then pages in order

Index can be clustered or unclustered
- When index is clustered it means the records themselves are stored in index, not pointers
- I.e. a clustered index ensures that all data is stored in some order 
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/hash-ways-to-store.png" alt="Image">
- Usually there is only one clustered index per relation (otherwise the data will be duplicated)

If an index (say, [B-Tree](B-Tree)) is not clustered, 
- then instead of following each pointer 
- can use Bitmap Heap Scan


### Algorithm
- Collect all the pointers 
- Then group them by pages on disk 
- And retrieve them one-by-one 

Reasons:
- to avoid following each pointer separately 
- to make scans on clustered indexes more efficient

## Complexity
$k$ - pointers from the index, $p$ - distinct pages they point to

- bitmap: $O(k)$ insertions
- heap read: $p$ page accesses, in page order
- naive pointer following: up to $k$ accesses, same page visited again and again
- exact bitmap: 1 bit per heap page

## See also
- [B-Tree](B-Tree)
- [Indexing (databases)](Indexing_%28databases%29)
- [Secondary Index](Secondary_Index)

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
