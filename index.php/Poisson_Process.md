---
layout: default
permalink: /Poisson_Process
tags:
- probability
title: Poisson Process
---
## Poisson Process
Consider events occurring at random moments in time.

An event stream (or flow of events) is a sequence of events that occur at random moments in time.

Examples:
- calls to a telephone exchange,
- arrivals of aircraft at an airport,
- arrivals of customers at a business,
- a sequence of component failures.


## Properties of a Simple (Poisson) Stream
A simple stream is a stream that possesses the following properties:

### Stationarity
The [probability](Probability) of $k$ events occurring in any interval depends only on $k$ and the length $t$ of the interval, and does not depend on the starting point. The time intervals are assumed to be non-overlapping.

### Lack of Aftereffect (Memorylessness)
The probability of $k$ events occurring in any time interval does not depend on whether events occurred before that interval or not. That is, the history of the stream does not affect the probability of an event occurring in the near future.

### Orderliness
In an infinitesimally small time interval, at most one event can occur.


If a stream represents the sum of a very large number of independent events, each of which has a negligible influence on the total sum, then the aggregate stream (provided it is orderly) is close to a simple (Poisson) stream.


## Stream Intensity
The intensity $\lambda$ of a stream is the average number of events occurring per unit of time.

If $\lambda$ is known, then the probability of $k$ events in a simple stream is given by the [Poisson formula](Poisson_Limit_Theorem):

$P_t(k) = (\lambda t)^k \frac{e^{-\lambda t}}{k!}$
This formula satisfies all three properties.

The number of events in an interval of length $t$ follows the [Poisson Distribution](Poisson_Distribution) with parameter $\lambda t$, and a worked example with numbers is on that page.


## Variants/extensions
- homogeneous: intensity constant over time
- non-homogeneous: intensity depends on time - more events at some hours than at others
- compound: each event also has a random size, e.g. an insurance claim amount; count of events + total size

## Applications
- arrivals in queues: customers at a desk, requests at a server
- calls at a call center
- radioactive decay events
- insurance claims over time

## See also
- Poisson Limit Theorem
- [Poisson Distribution](Poisson_Distribution)

## Sources
- Gmurman V.E., Probability Theory and Mathematical [Statistics](Statistics) -- 9th edition. Moscow: Vysshaya Shkola, 2003.
