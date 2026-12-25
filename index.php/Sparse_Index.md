---
layout: default
permalink: /Sparse_Index
tags:
- database-indexes
- database-systems-architecture
title: Sparse Index
last_updated: 2026-09-23
---
## Sparse Index
A sparse index has one (key, pointer) per each block - not one per record. So it uses less space than a [Dense Index](Dense_Index), but requires more time to find a record: not all keys are referenced by this index, pointers point only to the 1st key of the block, and we cannot say from index if a key is present or not - always need to follow a pointer, load the block and check the key there.

A sparse [index](Indexing_%28databases%29) has one (key, pointer) per each block
- so it uses less space than [Dense Index](Dense_Index)
- but requires more time to find a record


<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-ind-1.png" alt="Image">
- not all keys are referenced by this index
- pointers point only to the 1st key of the block
- cannot say from index if a key is present or not, always need to follow a pointer, load the block and check the key there

### Nested Levels
Key benefit of this
- we can build the 2nd index on top of index
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-ind-2lev.png" alt="Image">


## Operations
### Lookup
Rule to retrieve record with specified $k$
- we find such $k$ in index that 
  - is greater or equal to $k$,
  - but less than consequent one

<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-ind-lookup.png" alt="Image">
- suppose we want to find a record with $k = 20$
  - $10 \leqslant k = 20 < 90$, follow 10
  - $10 \leqslant k = 20 < 30$, follow 10
  - load (10, 20) block
- if we looked for $k = 15$
  - we also would follow 10, and 10, then read the block and discover it's not there 

### Deletion
<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-delete-1.png" alt="Image">

suppose we want to delete $k = 40$
- we locate the record, remove it and leave a tombstone there 
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-delete-2.png" alt="Image">

if we want to delete $k = 30$
- locate the record, delete it and leave a tombstone there
- but we want to keep it sequential and continuous: so we move 40 up
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-delete-3.png" alt="Image">
- also note that we need to update the index as well: not it needs to point to 40 instead of 30

what if we want to delete both $k = 30$ and $k = 40$?
- locate the records and delete both
- the whole block is no longer needed - we remove the pointers to it along with corresponding index record
- so we remove 30 from the index and move 50 and 70 up
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-delete-4.png" alt="Image">


### Insertion
<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-ind-insert-1.png" alt="Image">

insert key 34
- we first locate where we insert
- lucky case: some room in the block, just add the record there

insert key 15
- this time no room in the block where we want to insert it 
- there are two options 
  - Immediate Reorganization
  - Overflow Blocks

*Immediate Reorganization*
- re-[distribution](Distributions) data
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-ind-insert-2.png" alt="Image">
- we try to push the data down
- in this case 20 is moved to the next block
- note that we also have to update the index key that points to the second block since its first key got updated
- worst case: we will move all the data blocks 
- variant: insert a new block and update the index 

*Overflow Blocks*
- we create a new block and create a pointer to it from 
- it will be reorganized later 
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-ind-insert-3-overflow.png" alt="Image">
- it may degenerate to a linked list 
  - may have to traverse the whole chain only to find out that the value is not there
  - i.e. back to linear search 


## Duplicate Keys
Suppose we have duplicate keys in our [database](Database). How to build index?

### Option 1
There could be some problems we build it same way as without assuming duplicate keys
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-ind-dup-problems.png" alt="Image">
- careful with looking for 20 or 30
- if we follow the pointer for 20, we'll loose the previous record for 20
- so in this case will need to also load the previous block to check if it contains something

### Option 2
We may point to previous values, so we know the range
- <img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/dbsa/ind/sparse-ind-dup-2.png" alt="Image">
- so in the index we indicate the *first new* (not seen previously) key from block


## Complexity
$n$ - number of records, $b$ - records per data block

lookup:
- search the index level by level: one block per level
- then read one data block
- with $L$ levels: $L + 1$ block accesses
- one level: 2 accesses (index block + data block)

size of the index:
- one entry per data block, so $n / b$ entries
- $b$ times fewer entries than a [Dense Index](Dense_Index) on the same file

insert / delete:
- same search as lookup + update the block
- insert into a full block: move records to the next blocks or use an overflow block (see Insertion above)

## Variants
- multi-level sparse index: sparse index on top of a sparse index (see Nested Levels above)
- sparse index with overflow blocks: no reorganization at insert time, overflow goes to a chained block
- on a key the file is not sorted by a sparse index does not work: use a [Secondary Index](Secondary_Index) (dense index + sparse index on top of it)

## See also
- Indexing (databases)
- Dense Index
- [Secondary Index](Secondary_Index)

## Sources
- [Database Systems Architecture (ULB)](Database_Systems_Architecture_%28ULB%29)
<div class="mlwiki-newsletter">
  <h2>DataTalks.Club Weekly</h2>
  <p>This page covers one concept. Our courses and events go deeper into it. Every Monday we send the week's free ML and AI courses, live workshops, new articles and podcast episodes to 155,000+ subscribers. Subscribe here, unsubscribe at any time.</p>
  <form class="mlwiki-newsletter-form" data-mlwiki-newsletter-form method="post" action="https://relay.datatalks.club/api/public/lists/dtc-newsletter/subscribe">
    <input type="email" name="email" required placeholder="you@example.com" autocomplete="email" aria-label="Email">
    <input type="text" name="company" tabindex="-1" autocomplete="off" class="mlwiki-newsletter-hp" aria-hidden="true">
    <button type="submit">Subscribe</button>
  </form>
  <p class="mlwiki-newsletter-status" data-mlwiki-newsletter-status role="status" hidden></p>
</div>
<script src="{{ '/assets/js/newsletter-signup.js' | relative_url }}" defer></script>
