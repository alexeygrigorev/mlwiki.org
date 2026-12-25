---
layout: default
permalink: /Types_of_Data
tags:
- data-models
title: Types of Data
---
## Types of Data
There are two types of data:
- with [data model](Data_Model): structured, know what to expect
- without data model: structured, have to impose some structure, harder to know what to expect


## With [Data Model](Data_Model)
### Structured
- Relations in a [Relational Databases](Relational_Databases)
- Relational Data Model


### Semi-structured
- [XML](XML), HTML, JSON
- Also have some Data Model: [Semi-Structured Data Model](Semi-Structured_Data_Model)
- Data Model can be expressed via constrains with schemas: [DTD](DTD) or [XML Schema](XML_Schema)


## No [Data Model](Data_Model)
### Unstructured
- Free text: need [Text Mining](Text_Mining) and [NLP](NLP) techniques
- Audio, Video
- Use [Information Retrieval](Information_Retrieval) to index and structure unstructured data - especially text


### Machine-generated data
- Sensors, 
- Internet of Things

## Applications
In practice the classification is a storage decision. Relations for structured data, documents for semi-structured data, and indexes and text mining for unstructured data, because a free text cannot be queried like a table.

## See also
- [Data Model](Data_Model)
- [Relational Databases](Relational_Databases)
