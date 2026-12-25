---
layout: default
permalink: /Dijkstra's_Shortest_Path
tags:
- algorithms
- graphs
title: Dijkstra's Shortest Path
---
## Dijkstra's Shortest Path
Goal: to find the shortest path in a [graph](Graph) from a single-source s

input
- directed graph $G = (V, E)$
- each edge has non-negative length
- source vertex $s$

output
- for each $v \in V$ complete
- $L(v)$ = length of the shortest path from $s$ to $v$ in $G$

## Algorithm
Dijkstra's(graph $G$, vertex $s$)

Initialization:
- $X = \{s\}$: vertices we've processed so far
- $A[s] = 0$: at the end, it'll be populated with the shortest paths
- $B[s] = \varnothing$ (empty path): computed shortest path, or explanation only

Main loop: 
- we examine all edges that came from $X$ to $V - X$
- and among all vertices we pick one which gives the minimal score in Dijkstra's greedy criterion $A[v] + l_{vw}$: we call it *minimizing edge*


while $X \neq V$:
- for all $(v, w) \in E$
- with $v \in X$ and $w \notin X$
- pick a pair that minimizes $A[v] + l_{vw}$ ($A[v]$ is already computed in earlier iterations)
- let the minimizing edge be $(v^*, w^*)$
- add $w^*$ to $X$
- $A[w^*] = A[v] + l_{v^*w^*}$: shortest path from $s$ to $w^*$
- $B[w^*] = B[v^*] + (v^*, w^*)$


Example 
- $s$ - starting vertex 
- <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/2b7gkb7r01nl56v8o3l1pgpchd.png" alt="Image" />


Non-example 
- won't compute the shortest path for non-negative edges
- <img src="https://raw.githubusercontent.com/alexeygrigorev/wiki-figures/master/legacy/1ivblqfc6cju4p352nbq9mmad2.png" alt="Image" />

## Worked example
directed graph, source $A$:
- $A \to B$ length 2, $A \to C$ length 5
- $B \to C$ length 1, $B \to D$ length 4
- $C \to D$ length 1

run:
- $X = \{A\}$, $A[A] = 0$
- minimizing edge from $X$: $A \to B$, score 2. add $B$, $A[B] = 2$
- candidates now: $A \to C$ = 5, $B \to C$ = 2 + 1 = 3, $B \to D$ = 2 + 4 = 6. minimum is $B \to C$. add $C$, $A[C] = 3$
- remaining: $C \to D$ = 3 + 1 = 4, against 6 for $D$ from before. add $D$, $A[D] = 4$

result: $A = 0$, $B = 2$, $C = 3$, $D = 4$
note: the direct edge $A \to C$ (length 5) is on no shortest path, via $B$ it is 3

## Implementation notes
- don't need the $B$ array
- $\Theta(mn)$ - naive implementation of Dijkstra's
- with [heaps](Heap) - better speed

### Heaps to speed up Dijkstra
invariants to keep with heaps
- elements in heap: vertices in $V - X$ (not processed)
- for $v \notin X$
  - $\text{key}[v]$ = smallest Dijkstra's greedy score of $(u, v) \in E$ with $v \in X$
  - $\text{key}[v] = +\infty$ if an edge doesn't exist

if maintain 2nd invariants
- extract-min returns vertex $w^*$ to add to $X$ next

to maintain 2nd invariant
- when we extract $w$ from heap (added to $X$)
- for each edge $(w, v) \in E$
- if $v \in V - X$ (i.e. already in the heap)
- we update the key
  - delete $v$ from heap
  - recompute $\text{key}[x] = \min(\text{key}[u], A[w] + l_{wv})$
  - re-insert $v$ into heap


running time with heaps: $O(m \log_2 n)$


## Implementation
```
public static final int INFINITY = 1000000;

public static int[] dijkstra(UndirectedWeightedGraph graph, int s) {
    int dist[] = new int[graph.getN()];
    Arrays.fill(dist, INFINITY);

    List<HeapNode<Integer, Integer>> heapNodesList = prepareHeapNodesList(graph.getN());

    Heap<Integer, Integer> heap = Heap.naturalMin();
    HeapNode<Integer, Integer> sourceHeapNode = heap.insert(s, 0);
    heapNodesList.set(s, sourceHeapNode);

    for (int i = 0; i < graph.getN(); i++) {
        if (i |  = s) { |            HeapNode<Integer, Integer> result = heap.insert(i, INFINITY); |            heapNodesList.set(i, result);
        }
    }

    int n = graph.getN();

    while (n > 0) {
        HeapNode<Integer, Integer> node = heap.extractFirst();
        int distance = node.getKey();
        int nodeNumber = node.getValue();
        dist[nodeNumber] = distance;

        for (Edge edge : graph.adjacent(nodeNumber)) {
            int to = edge.getTo();
            HeapNode<Integer, Integer> toNode = heapNodesList.get(to);
            int newDistance = distance + edge.getWeight();
            if (newDistance < toNode.getKey()) {
                heap.decreaseKey(toNode, newDistance);
            }
        }

        n--;
    }

    return dist;
}

@SuppressWarnings("unchecked")
private static List<HeapNode<Integer, Integer>> prepareHeapNodesList(int n) {
    List<?> list = Arrays.asList(new HeapNode[n]);
    return (List<HeapNode<Integer, Integer>>) list;
}
```

Heap implementation can be found here: Heap#Implementation

### In Python
The same algorithm, with `heapq` from the standard library:

```python
import heapq


def dijkstra(graph, source):
    dist = {v: float('inf') for v in graph}
    prev = {v: None for v in graph}
    dist[source] = 0
    pq = [(0, source)]

    while pq:
        d, v = heapq.heappop(pq)
        if d > dist[v]:
            continue
        for w, length in graph[v]:
            nd = d + length
            if nd < dist[w]:
                dist[w] = nd
                prev[w] = v
                heapq.heappush(pq, (nd, w))

    return dist, prev


graph = {
    's': [('a', 1), ('b', 4)],
    'a': [('b', 2), ('c', 5)],
    'b': [('c', 1)],
    'c': [],
}

dist, prev = dijkstra(graph, 's')
print(dist)
print(prev)
```

Output:
```
{'s': 0, 'a': 1, 'b': 3, 'c': 4}
{'s': None, 'a': 's', 'b': 'a', 'c': 'b'}
```

dist from s:
- a = 1 (edge s-a)
- b = 3 (via a: 1 + 2; direct edge s-b = 4)
- c = 4 (via b: 3 + 1; via a: 1 + 5 = 6)

prev: a from s, b from a, c from b. path to c: s, a, b, c


## Variants
- Bellman-Ford: handles negative edge lengths (Dijkstra does not allow them). $O(n \cdot m)$, also detects negative cycles reachable from the source
- A* search: Dijkstra directed at one target vertex, guided by a heuristic estimate of the remaining distance. vertices are extracted by $A[v] + h(v)$ instead of $A[v]$
- bidirectional Dijkstra: run from the source and from the target at the same time, stop when the searches meet

## See also
- [Graphs](Graphs)
- [Graph Search](Graph_Search): [Breadth-First Search](Breadth-First_Search) and [Depth-First Search](Depth-First_Search)


## Sources
- [Algorithms Design and Analysis Part 1 (coursera)](Algorithms_Design_and_Analysis_Part_1_%28coursera%29)
- http://algorithms.soc.srcf.net/notes/dijkstra_with_heaps.pdf
