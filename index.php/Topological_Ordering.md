---
layout: default
permalink: /Topological_Ordering
tags:
- algorithms
- graphs
- sorting
title: Topological Ordering
last_updated: 2026-09-23
---
## Topological Ordering
A *topological ordering* for a directed [graph](Graph) $G$ is a labelling $f$ of $G$'s nodes such that
- the $f(v)$'s are the set $\{1, 2, ..., n\}$
- $(u, v) \in G$ => $f(u) < f(v)$
- all edges go forward

Example:
- graph <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/30n9ocu0akrqskcbbemhfamnld.png" alt="Image" />
- possible orderings <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/1g0c9hkcn6db8rsd4somiag97q.png" alt="Image" />

Motivation:
- sequence tasks while respecting all constains
  - [courses](Courses) at uni with prerequisites

## Straightforward solution
- every directed graph has a *sink* vertex  <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/4ptua7u63ola9kq942q7f108s8.png" alt="Image" />
- compute backwards, finding a sink on each iteration

Idea:
- let $v$ be sink of $G$
- set $f(v) = n$
- recurse on $G - \{v\}$

But it can be computed using [Depth-First Search](Depth-First_Search) very quickly

## DFS solution
- dfs finds a sink
- and unfolds backwards numerating the vertices

Consists of 2 routines: DFS-loop and DFS

DFS-loop(graph $G$):
- mark all vertices not explored
- current label = $n$
- for each vertex $v$
  - if $v$ not explored
  - DFS($G$, $v$)


DFS(graph $G$, vertex $s$):
- for every edge $(s, v)$
  - if $v$ not explored
  - mark $v$ explored
  - DFS($G$, $v$)
- set $f(s)$ = current label
- current label = current label - 1

## Cycles
if $G$ has a [directed] cycle, it has no topological ordering. It is possible to modify the algorithm so it will inform about cycles.

Idea: instead of marking the vertices as explored, mark them with two colors:
- one color means "the vertex is being processed"
- another color means "the vertex has been processed"

Modifications:
- check if vertex $s$ is already *being proceed* - and if so, report a cycle 
- mark the vertex as *being processed*
- proceed as usually
- before leaving the routine, mark the vertex as *done*


## Implementation
```java
public class TopologicalOrdering {
    private final List<String> vertices;
    private final Graph graph;
    private final Map<String, Status> visitedVertices;
    private final List<String> result = Lists.newLinkedList();

    // some initialization

    private static enum Status {
        STARTED, DONE;
    }

    public List<Rule> run() {
        for (String vertex : vertices) {
            if (|  visitedVertices.containsKey(vertex)) { |                dfs(graph, vertex); |            }
        }

        return result;
    }

    private void dfs(Graph graph, String vertex) {
        Status status = visitedVertices.get(vertex);
        if (status == Status.STARTED) {
            throw new IllegalStateException("Look ma I got a cycle|  "); |        } |
        if (status == Status.DONE) {
            return;
        }

        visitedVertices.put(vertex, Status.STARTED);

        for (String to : graph.adjacent(vertex)) {
            dfs(graph, to);
        }

        visitedVertices.put(vertex, Status.DONE);
        result.add(vertex);
    }
}
```

## Complexity
$n$ - number of vertices, $m$ - number of edges

- DFS solution: every vertex and every edge visited once, $O(n + m)$
- straightforward sink-removal solution: rescan the graph after removing each vertex, $O(n \cdot (n + m))$ worst case
- space: $O(n)$ for the marks and the labels, on top of the graph

## Variants
- Kahn's algorithm: repeatedly output a vertex with in-degree 0 and remove it. such vertices are kept in a queue, running time $O(n + m)$. queue empties before all vertices are output -> the graph has a cycle
- lexicographically smallest ordering: Kahn's algorithm with a min-heap instead of a queue, $O((n + m) \log n)$

## See also
- Depth-First Search

## Sources
- [Algorithms Design and Analysis Part 1 (coursera)](Algorithms_Design_and_Analysis_Part_1_%28coursera%29)
- http://en.wikipedia.org/wiki/Topological_sorting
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
