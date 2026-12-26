---
layout: default
permalink: /Functional_Programming
tags:
- functional-programming
- programming
title: Functional Programming
last_updated: 2026-09-23
---
## Functional Programming

Key ideas:
- One or more data types
- Operations on that data
- Laws that describe the relationships between values and operations
- No mutations (state changes)
Goal:
- Focus on the key ideas
- Avoid state changes
- Be able to use abstraction to compose complex functions from simple ones


*Functional Programming*
- In the narrow sense - programming without state changes, loops, assignments, and other constructs inherent to imperative programming
- In the broad sense - focusing on functions
- Functions as the primary unit of abstraction
  - Functions can be defined anywhere, including inside other functions
  - Functions can be created, returned as results, and passed as parameters to other functions
  - Complex functions can be composed from simpler functions


Functions that take other functions as arguments or return them as results are called *higher-order functions*.

### Advantages
- Easy to understand and write
- Modularity
- Easy to parallelize


## Expression Evaluation
Since functional languages have no side effects (because there are no state changes), the Substitution Model [link](http://mitpress.mit.edu/sicp/full-text/book/book-Z-H-10.html#%_sec_1.1.5) can be used to evaluate expressions.
- The basic idea: gradually reduce the expression to some value
- This is called *$\lambda$-calculus* - the foundation of functional programming

A *side effect* is a change in previously established definitions. Functions with side effects cannot be expressed using this model.

### Algorithm
- Evaluate all function argument values from left to right
- Replace the function call in the code with the body of that function
- Replace formal arguments in the function body with the values

### Worked Example
The Substitution Model is used to evaluate function values.

```
def square(x: Double) = x * x
```

call-by-value (<code>CBV</code>)

```
- square(2 + 2)
- square(4)
- 4 * 4
- 16
```

## Functional Languages
- Scala ([Functional Programming Principles in Scala (coursera)](Functional_Programming_Principles_in_Scala_%28coursera%29))
- Haskell

## Literature
- Structure and Interpretation of Computer Programs [link](http://newstar.rinet.ru/~goga/sicp/sicp.pdf) [link](http://mitpress.mit.edu/sicp/full-text/book/book.html)
- A. Field, P. Harrison, Functional Programming.

## See Also
- [Functional Programming Principles in Scala (coursera)](Functional_Programming_Principles_in_Scala_%28coursera%29)
- [MapReduce](MapReduce)

## Sources
- Functional Programming Principles in Scala (coursera)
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
