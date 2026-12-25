---
layout: default
permalink: /Milestone_Pattern
tags:
- business-process-management
title: Milestone Pattern
---

## Milestone Pattern
This is a State-based [Workflow Pattern](Workflow_Patterns)

Consider the following example:
- at the airport, you can check in only 24h before the flight 
- so we need to trigger this process only when appropriate

<img src="https://raw.github.com/alexeygrigorev/wiki-figures/master/ulb/bpm/yawl/yawl-milestone.png" alt="Image">




## Applications
Used when an activity is available only while the process is in a certain state:
- flight check in: possible only after the booking is paid and only until the flight departs
- comments on a draft: accepted only while the draft is in review - before the review starts and after it closes the comment activity is not enabled

## Sources
- [Business Process Management (ULB)](Business_Process_Management_%28ULB%29)
