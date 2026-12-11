---
title: "Designing for Change: Adaptable Systems and Adaptable Engineers"
seoTitle: "Designing for Change in the AI Era | Systems Thinking"
description: "Why tools and systems will keep changing, why narrow layer specialization weakens with AI, when deep expertise still matters, and how to design for change."
layout: section.njk
sectionGroup: systems-thinking
breadcrumb:
  - href: /architecture-for-ai-agents/
    label: Thinking
  - href: /perspectives/systems-thinking/
    label: Systems thinking
  - label: "Designing for change"
permalink: /perspectives/systems-thinking/designing-for-change/
canonical: https://enricopiovesan.com/perspectives/systems-thinking/designing-for-change/
ogTitle: "Designing for Change: Adaptable Systems and Adaptable Engineers"
ogDescription: "Why tools and systems will keep changing, why narrow layer specialization weakens with AI, when deep expertise still matters, and how to design for change."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "Will AI reduce the need for specialists?"
    a: "It reduces the need for narrow specialists in one layer of the stack, because AI tools make it easier to work across layers. Deep experts are still essential where few people understand how something works."
  - q: "How do you design software that survives tool changes?"
    a: "Put stable contracts at the boundaries, keep business logic independent of any single runtime or framework, and avoid letting one tool's assumptions spread through the whole system."
  - q: "What makes an engineer adaptable?"
    a: "Understanding why a system is built the way it is, not only how to use the current tools, and being willing to question whether those tools are still the right choice."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/) (Apress). Part of [Systems thinking in the AI era](/perspectives/systems-thinking/).*

The tools we use to build software will not stay the same. That has always been true, but the pace has changed. The frameworks, models, and agents a team relies on today may be replaced within a year or two. Designing for that is now part of the job.

I think about this at two levels: the systems we build, and the people who build them.

## Why is narrow layer specialization weakening?

For many years, engineering teams were organized by layer. Back end engineers, front end engineers, and infrastructure engineers each owned their part of the stack. Crossing layers was slow because each one had its own tools and its own knowledge.

AI tools lower the cost of crossing. An engineer who knows the back end well can now build a reasonable front end with help, or wire a service into the infrastructure without waiting for another team. Specialists can pick up a broader set of tools much more easily than before.

That means fewer roles need to be defined by a single layer. The engineers who adapt best are the ones who understand how the layers connect.

## When is deep specialization still worth it?

There are parts of every system that very few people understand: a storage engine, a pricing model, a security boundary, a performance-critical path. Deep expertise there is valuable and hard to replace.

The condition I would add is that the specialist stays willing to ask whether the current tool is still the right one. Expertise that defends a tool past its usefulness becomes a constraint on the system. Expertise that knows when to move on is an asset.

## How do you design systems that survive tool changes?

The systems that adapt well share a few traits:

- **Stable contracts at the boundaries.** If each capability declares what it does in a contract, the implementation behind it can change without breaking its users.
- **Business logic that is independent of its runtime.** When the rules that make your product work are tied to one framework or one host, changing that framework means rewriting the rules. Keeping them portable is the problem [Universal Microservices Architecture](/uma/) addresses.
- **Contained dependencies.** One tool's assumptions should not spread through the whole codebase.
- **Replaceable agents and models.** Treat the AI tools you use as components behind an interface, so you can swap them as better ones arrive.

## What does it mean to imagine the future version of a system?

The people I value most on an architecture team can look at a system and describe what it should become, not only what it is. They see the current tools as one stage, and they make choices today that keep the next stage possible.

This is a systems thinking skill. It means understanding why the system is shaped the way it is, which parts are essential and which are accidents of the tools available when it was built, and how to change the accidental parts without breaking the essential ones.

## How do you build adaptable teams?

A few practices help:

- **Hire for understanding.** Look for people who can explain why a design works, not only how to use a framework.
- **Rotate across layers.** Let engineers spend time in parts of the stack they do not usually touch.
- **Review tool choices regularly.** Ask once a year whether each major tool is still the right one, and be willing to change the answer.
- **Write down intent.** When the reason for a design is recorded, the next team can change the tool without losing the reason.

## Frequently asked questions

### Will AI reduce the need for specialists?

It reduces the need for narrow specialists in one layer of the stack, because AI tools make it easier to work across layers. Deep experts are still essential where few people understand how something works.

### How do you design software that survives tool changes?

Put stable contracts at the boundaries, keep business logic independent of any single runtime or framework, and avoid letting one tool's assumptions spread through the whole system.

### What makes an engineer adaptable?

Understanding why a system is built the way it is, not only how to use the current tools, and being willing to question whether those tools are still the right choice.

## Go deeper

- [Systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/), the essay that ties the ten principles together
- *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers how contracts at the boundaries let a company change its tools without losing what it knows. [Pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).
- [Universal Microservices Architecture](/books/universal-microservices-architecture/), on keeping business logic portable as runtimes change
