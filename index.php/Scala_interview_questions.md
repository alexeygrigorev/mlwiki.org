---
layout: default
permalink: /Scala_interview_questions
tags:
- interviews
- scala
title: Scala interview questions
last_updated: 2026-12-25
---
## Part 1 Theoretical

Answers are taken from the notes for
[Functional Programming Principles in Scala (coursera)](Functional_Programming_Principles_in_Scala_(coursera)).

### What are Scala collections?

The main sequence type is the list. A list `List(x1, ..., xn)`:

- is immutable
- is defined recursively: an element called the *head* and a list called the *tail*
- is *homogeneous*: all elements have the same type

Lists are built from the empty list `Nil` and the `::` operator (Cons), which prepends an element:

```
fruit = "apples" :: "pears" :: Nil
nums = 1 :: 2 :: 3 :: Nil
```

`::` is right-associative, and it is a method: `1 :: 2 :: Nil` is `Nil.::(2).::(1)`.

List methods: `xs.head` (first element), `xs.tail` (all but the first), `xs.isEmpty`, `xs.length`, `xs.last`, `xs.init` (all but the last), `xs take n`, `xs drop n`, `xs(i)`, `xs ++ ys` (concatenation), `xs.reverse`, `xs.updated(n, x)`, `xs.indexOf(x)`, `xs.contains(x)`. The common processing operations are `map` (transform each element), `filter` (keep elements satisfying a condition) and `foldLeft` / `foldRight` (combine all elements into one value).

Other collections:

- `Vector`: a `Seq` with more efficient element access than `List` (accessing the middle of a list means traversing all preceding elements). `x +: xs` prepends, `xs :+ x` appends.
- `Range`: evenly spaced integers, created with `to` (inclusive), `until` (exclusive) and `by` (step): `1 until 5` is 1, 2, 3, 4; `1 to 10 by 3` is 1, 4, 7, 10.
- `Seq`: the common base class for `Vector`, `List` and `Range`. Strings and arrays support the same operations and are implicitly converted to `Seq` when needed.
- `Set`: a collection in which elements do not repeat: `Set("apple", "banana", "pear")`.
- `Map`: key-value pairs, `Map("I" -> 1, "V" -> 5, "X" -> 10)`. Applying a map to a missing key throws an exception; `get` returns an `Option` instead: `None` if the key is absent, `Some(x)` if it is present.

### What is pattern matching?

Pattern matching is a generalization of the `switch` construct from Java for class hierarchies. Classes marked with the keyword `case` can be used in pattern matching constructs.

```python
def eval(e: Expr): Int = e match {
  case Number(n) => n
  case Sum(e1, e2) => eval(e1) + eval(e2)
}
```

Declaration rules:

- the keyword `match` is used
- a sequence of the form `pattern => expression` for each *case*
- for each case, the expression is matched against the pattern
- if none of the patterns can be matched with the given value, a `MatchError` is thrown

Patterns can be composed of:

- constructors (e.g. `Number`, `Sum`)
- variables (`n`, `e1`, `e2`)
- wildcard patterns (`_`), which match any value
- constants, e.g. `1`, `true`

Tuples and lists can also be used as patterns: `case (c, count)` matches a pair, `x :: xs` matches a list with head `x` and tail `xs`. A *guard* can be added to a pattern; the expression is executed only if the condition holds:

```python
def positiveSingleton(xs: List[Int]): Boolean = xs match {
  case x :: Nil if x > 0 => true
  case _ => false
}
```

### What are type parameters?

A definition can be generalized with *type parameters*, so that it works for more than one type. An `Int` list:

```
trait IntList ...
class Cons(val head: Int, val tail: IntList) extends IntList ...
class Nil extends IntList ...
```

can only be used with `Int`. With a type parameter it becomes a list of any type:

```
trait List[T] ...
class Cons(val head: T, val tail: List[T]) extends List[T] ...
class Nil extends List[T] ...
```

Functions can also have type parameters:

```
def singleton[T](elem: T) = new Cons[T](elem, new Nil[T])
singleton[Int](1)
singleton[Boolean](true)
```

A type parameter can be bounded: `S <: T` is an *upper bound* (`S` is a subtype of `T`), `S >: T` is a *lower bound* (`S` is a supertype of `T`). Both can be combined, e.g. `[S >: NonEmpty <: IntSet]`.

### What is a case class?

A *case class* is a class marked with the keyword `case`. Case classes are used in pattern matching, and for each of them the compiler creates a *companion object* with an `apply` method, so one can write `Number(1)` instead of `new Number(1)`:

```
trait Expr
case class Number(n: Int) extends Expr
case class Sum(e1: Expr, e2: Expr) extends Expr
```

### What are nested functions?

A function can be defined inside another function. This avoids "namespace pollution": auxiliary functions that are only meaningful for one algorithm are not visible outside it. In the square root example, `sqrtIter`, `isGoodEnough` and `improve` live inside `sqrt`:

```python
def sqrt(x: Double): Double = {
  def sqrtIter(guess: Double, x: Double): Double =
    if (isGoodEnough(guess, x)) guess
    else sqrtIter(improve(guess, x), x)

  def isGoodEnough(guess: Double, x: Double) =
    abs(guess * guess - x) / x < 0.001

  def improve(guess: Double, x: Double) =
    (guess + x / guess) / 2

  sqrtIter(1.0, x)
}
```

The curly braces define a *code block*, which is also an expression. Scoping rules:

- definitions inside a block are not visible outside it (local scope)
- definitions outside the block are visible inside it (parent scope)
- definitions inside the block shadow definitions outside it

### What are polymorphic methods?

A *polymorphic method* is a method with type parameters: the types are given at the call site, not fixed in the definition.

```
def singleton[T](elem: T) = new Cons[T](elem, new Nil[T])
```

Type parameters can be bounded. `assertAllPos` takes an `IntSet` and returns the same `IntSet`; called with `Empty` it should return `Empty`, and with `NonEmpty` it should return `NonEmpty`. An upper bound gives exactly that:

```
def assertAllPos[S <: IntSet](r: S): S = ...
```

### What is currying?

*Currying* is writing a function as a chain of functions, each taking one parameter list. `sum` below returns another function which "remembers" `f`:

```python
def sum(f: Int => Int): (Int, Int) => Int = {
  def sumF(a: Int, b: Int): Int =
    if (a > b) 0
    else f(a) + sumF(a + 1, b)

  sumF
}

def sumInts = sum(x => x)
def sumCubes = sum(x => x * x * x)
```

`sum(cube)` returns a function that is immediately applied to arguments 1 and 10:

```
sumCubes(1, 10) == (sum(cube))(1, 10)
```

Scala has special syntax for such functions — multiple parameter lists:

```python
def sum(f: Int => Int)(a: Int, b: Int): Int =
  if (a > b) 0 else f(a) + sum(f)(a + 1, b)
```

### What are higher-order functions?

Functions in Scala are first-class objects: a function can be passed as a parameter or returned as a value. Functions that do this are called *higher-order functions*.

```python
def sum(f: Int => Int, a: Int, b: Int): Int =
  if (a > b) 0
  else f(a) + sum(f, a + 1, b)

def sumInts(a: Int, b: Int) = sum(id, a, b)
def sumCubes(a: Int, b: Int) = sum(cube, a, b)
def sumFactorials(a: Int, b: Int) = sum(fact, a, b)

def id(x: Int): Int = x
def cube(x: Int): Int = x * x * x
def fact(x: Int): Int = if (x == 0) 1 else fact(x - 1)
```

The type `A => B` describes a function that takes an argument of type `A` and returns a result of type `B`. A function without a name is an *anonymous function*: `(x: Int) => x * x`.

### What are traits?

As in Java, a class in Scala can have only one superclass. To enable code reuse from multiple superclasses, *traits* are used. Declaring a trait is similar to declaring an abstract class, but a class can use multiple traits with the keyword `with`:

```
trait Planar {
  def height: Int
  def width: Int
  def surface = height * width
}

class Square extends Shape with Planar with Movable {
  // ...
}
```

Traits are similar to interfaces in Java, but they can contain fields and concrete methods.

### What are unified types?

All types in Scala form one hierarchy:

- the base type for all types is `Any`, which contains basic methods like `==`
- for all classes, the base class is `AnyRef` (a synonym for `java.lang.Object`)
- for primitives, the base type is `AnyVal`
- `Nothing` is at the bottom of the hierarchy and is a subtype of all types
- `Null` is the type of the value `null`; it is a subclass of all subclasses of `AnyRef`

```
val x = null // x: Null
val y: String = null // y: String
val z: Int = null // error: type mismatch (not a subclass of AnyRef)
```

### What is local type inference?

Scala infers types locally, so type parameters and annotations can be omitted when the compiler can derive them. `singleton` above can be called without the type parameter:

```
singleton(1)
singleton(true)
```

The same holds for function parameters: they can be omitted if the compiler can infer them, e.g. `sum(x => x, a, b)` instead of passing a named `Int => Int` function.

### What is call-by-name evaluation?

Under *call-by-value* (`CBV`), argument values are evaluated first, then the computed values are passed to the function. Under *call-by-name* (`CBN`), expressions are passed as arguments and are evaluated only when called inside the function body — and not evaluated at all if the parameter is not used.

If `CBV` terminates, then `CBN` also terminates, but the converse is not always true:

```python
def loop = loop
def first(x: Int, y: Int) = x

first(1, loop)
```

With `CBN` this terminates; with `CBV` it loops indefinitely. By default Scala uses `CBV`; `CBN` is requested with `=>` in the parameter type:

```python
def countOne(x: Int, y: => Int) = 1
```

Here `x` is evaluated as `CBV` and `y` as `CBN`. Definitions follow the same distinction: `def` creates a `CBN` definition (the right-hand side is evaluated on each use), `val` creates a `CBV` definition (evaluated immediately).

## Coding tasks
### Not solved
- https://gist.github.com/oxbowlakes/1958028
- https://gist.github.com/oxbowlakes/1958039

### With Solution
- http://sujitpal.blogspot.co.uk/2009/01/scala-mock-interview-coding-questions.html

## Links
- http://programmers.stackexchange.com/questions/58145/how-scala-developers-are-being-interviewed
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

## See Also

- [Functional Programming Principles in Scala (coursera)](Functional_Programming_Principles_in_Scala_(coursera))
- [Interview questions](Interview_questions)
- [Data Science Interview Questions](Data_Science_Interview_Questions)
