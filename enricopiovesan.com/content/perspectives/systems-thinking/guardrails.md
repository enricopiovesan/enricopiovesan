---
title: "Guardrails in the Path: Making the Right Thing the Default"
seoTitle: "Guardrails by Default for AI and People | Systems Thinking"
description: "Why asking every builder to find the rules does not scale, how to build guardrails into paved paths, and what that means for AI agents and security."
layout: section.njk
sectionGroup: systems-thinking
breadcrumb:
  - href: /architecture-for-ai-agents/
    label: Thinking
  - href: /perspectives/systems-thinking/
    label: Systems thinking
  - label: "Guardrails in the path"
permalink: /perspectives/systems-thinking/guardrails/
canonical: https://enricopiovesan.com/perspectives/systems-thinking/guardrails/
ogTitle: "Guardrails in the Path: Making the Right Thing the Default"
ogDescription: "Why asking every builder to find the rules does not scale, how to build guardrails into paved paths, and what that means for AI agents and security."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What is a guardrail in software engineering?"
    a: "A guardrail is a constraint built into the tools and paths people use, so the safe choice happens by default. Examples are templates with access control already wired in, short-lived credentials, and policy checks that run in the pipeline."
  - q: "What is the difference between a guardrail and a gate?"
    a: "A gate stops work at the end and asks for approval. A guardrail shapes the route so most work never reaches the problem. Gates find mistakes late, and guardrails prevent many of them."
  - q: "Do guardrails slow teams down?"
    a: "Badly designed ones do. Good guardrails give fast feedback, say exactly how to fix the problem, and offer a clear way to request an exception."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/) (Apress). Part of [Systems thinking in the AI era](/perspectives/systems-thinking/).*

AI changes who builds software. People who were never trained as engineers now produce working code. Engineers now work in parts of the stack they never touched. Agents produce changes in every part of the system. More people are doing more kinds of work than they were prepared for.

That raises real questions. Who has access to what. Whether the change is secure. Whether the code, the design, and the user experience meet the standard the organization expects. These are not new questions, but the number of people and agents who need the answers has grown fast.

## Why does asking each builder to find the rules fail?

The traditional answer is documentation and review. Write down the standards, train people, and catch problems in review. That works when the number of builders is small and they stay in their lane.

It does not scale to a world where anyone can build anything. Every builder would need to find out what good looks like, where the limits are, and which rules apply to the part of the system they are touching. Most will not, because they do not know what they do not know. Agents will not either, unless the rules are in the material they read.

Review does not scale either. If the volume of changes doubles, review becomes the bottleneck, and reviewers start to skim.

## What does a guardrail in the path look like?

A guardrail moves the rule out of a document and into the route people take. Some examples:

- **Templates with the right defaults.** A new service starts with authentication, logging, and secret handling already wired in.
- **Scoped, short-lived credentials** for people and agents, so access expires instead of piling up.
- **Policy as code** that runs in the pipeline and fails with a clear message.
- **Dependency rules** that block packages with known problems before they are installed.
- **Contracts** that state what a capability must and must not do, checked on every change.
- **Design tokens and components** that make the approved look and behavior the easiest one to use.

In each case, doing the right thing takes no extra effort. Doing the wrong thing takes deliberate work.

## How are guardrails different from gates?

A gate is a check at the end: a security review, an approval step, a sign-off. Gates catch problems late, when fixing them is expensive, and they put the burden on a small number of reviewers.

A guardrail shapes the route so most problems never happen. You still need some gates for the highest risk changes. But a system that relies mostly on gates will slow down as volume grows, and a system that relies mostly on guardrails will not.

## Are guardrails about speed?

I think of guardrails as a separate concern from speed. A paved path makes teams faster. The guardrails built into it exist to manage risk. The two work together, but they answer different questions. Speed asks how quickly a team can deliver. Guardrails ask what the worst outcome is if something goes wrong, and how to make that outcome smaller.

Keeping them separate helps when you make trade-offs. A guardrail that slows a team should be judged by the risk it reduces, not by the time it costs.

## What guardrails do AI agents need?

Agents need the same guardrails as people, plus a few that matter more for them:

- **Their own identity**, separate from the person who started them, with access limited to the task.
- **Contained execution**, so an agent that goes wrong cannot reach systems outside its task.
- **Machine-readable rules.** A rule in a wiki page is invisible to an agent. A rule in a contract or a policy file is not.
- **Automated checks on output**, because agents produce more changes than people can review closely.

The [Software Architecture Radar](/radar/) has tracked agent identity and permissions as a recurring theme since July 2026, as more organizations learned this the hard way.

## How do you keep guardrails from becoming friction?

A guardrail that blocks work without explaining itself will be bypassed. Three things help:

- **Fast feedback.** The check runs early, not after a long build.
- **Actionable messages.** The failure says what is wrong and how to fix it.
- **A clear exception process.** When a team has a real reason to go beyond the rule, it can ask, and the answer comes quickly.

When guardrails are designed this way, most builders stop noticing them. That is the goal.

## Frequently asked questions

### What is a guardrail in software engineering?

A guardrail is a constraint built into the tools and paths people use, so the safe choice happens by default. Examples are templates with access control already wired in, short-lived credentials, and policy checks that run in the pipeline.

### What is the difference between a guardrail and a gate?

A gate stops work at the end and asks for approval. A guardrail shapes the route so most work never reaches the problem. Gates find mistakes late, and guardrails prevent many of them.

### Do guardrails slow teams down?

Badly designed ones do. Good guardrails give fast feedback, say exactly how to fix the problem, and offer a clear way to request an exception.

## Go deeper

- [Systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/), the essay that ties the ten principles together
- *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers how contracts turn the rules of a system into checks that people and agents meet by default. [Pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).
- [Contract-Driven AI Development](/c-dad/), where contracts become checks in the pipeline
