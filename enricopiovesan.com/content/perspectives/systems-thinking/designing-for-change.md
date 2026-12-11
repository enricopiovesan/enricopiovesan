---
title: "Designing for Change: Adaptable Software and Engineers in the AI Era"
seoTitle: "Designing for Change in Software Architecture | AI Era"
description: "Why tools will keep changing, why narrow layer specialists matter less with AI, when deep expertise still wins, and how to design software that adapts."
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
ogTitle: "Designing for Change: Adaptable Software and Engineers in the AI Era"
ogDescription: "Why tools will keep changing, why narrow layer specialists matter less with AI, when deep expertise still wins, and how to design software that adapts."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "Will AI reduce the need for specialist engineers?"
    a: "It reduces the need for people defined by a single layer of the stack, because AI makes it easier to work across layers. Deep experts remain essential where very few people understand how something works."
  - q: "How do you design software that survives tool changes?"
    a: "Put stable contracts at the boundaries, keep business logic independent of any single runtime or framework, contain each tool's assumptions, and treat AI models and agents as replaceable components."
  - q: "What makes an engineer adaptable?"
    a: "Understanding why a system is built the way it is, not only how to use the current tools, and being willing to question whether those tools are still the right choice."
  - q: "What is evolutionary architecture?"
    a: "Evolutionary architecture is an approach that expects change and designs for it, using clear boundaries and automated checks so a system can change safely over time."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/). One of ten principles in the [systems thinking series](/perspectives/systems-thinking/).*

Think about the tools your team relied on two years ago. Now think about how many of them you would choose again today.

If your answer is "most of them," you are either very lucky or not looking closely. The frameworks, models, and agents that teams depend on are changing faster than at any point I can remember. Designing for that change is no longer a nice extra. It is part of the job.

I think about it at two levels: the systems we build, and the people who build them.

> **In short:** The tools you use today will not be the tools you use in two years. Design systems with stable contracts at the boundaries and logic that does not depend on one runtime. Value people who understand why a system works and can imagine its next version, not only experts in today's tool.

## Why do narrow layer specialists matter less now?

For years, engineering teams were organized by layer. Back end engineers. Front end engineers. Infrastructure engineers. Each owned their slice of the stack, and crossing slices was slow because each one had its own tools and its own unwritten rules.

AI lowers the cost of crossing. A strong back end engineer can now build a decent front end with help, or hook a service into the infrastructure without waiting on another team. Specialists can pick up a much broader set of tools than they could a few years ago.

That means fewer roles need to be defined by a single layer. The engineers who adapt best are the ones who understand how the layers connect.

## When is deep expertise still worth it?

Every system has parts that very few people truly understand. A storage engine. A pricing model. A security boundary. A performance-critical path. Deep expertise there is valuable and hard to replace, and no AI tool changes that.

I would add one condition. The expert has to stay willing to ask whether the current tool is still the right one. Expertise that defends a tool long past its usefulness becomes a constraint on the whole system. Expertise that knows when to move on is one of the most valuable things a team can have.

## How do you design software that adapts?

Systems that survive tool changes tend to share four traits.

**Stable contracts at the boundaries.** When each capability declares what it does in a contract, you can replace what is behind it without breaking anyone who depends on it.

**Business logic that is independent of its runtime.** If the rules that make your product work are welded to one framework or host, changing that framework means rewriting the rules. Keeping them portable is the problem [Universal Microservices Architecture](/uma/) was written to solve.

**Contained dependencies.** One tool's assumptions should not leak through the whole codebase.

**Replaceable models and agents.** Put the AI tools you use behind an interface, so you can swap them as better ones arrive. They will.

Some people call this evolutionary architecture. Whatever the name, the idea is the same: expect change, and make it safe.

## What does it mean to imagine the next version of a system?

The people I value most on an architecture team can look at a system and describe what it should become, not only what it is today. They see the current tools as one stage, and they make choices now that keep the next stage possible.

That is a systems thinking skill. It means understanding why a system is shaped the way it is, which parts are essential, and which parts are accidents of whatever tools were around when it was built. Then it means changing the accidental parts without breaking the essential ones.

## How do you build adaptable teams?

A few habits make a real difference.

Hire for understanding. Look for people who can explain why a design works, not only how to use the framework it is built on. Let engineers rotate into parts of the stack they do not usually touch. Review your major tool choices once a year and be genuinely willing to change the answer. And write down intent. When the reason for a design is recorded, the next team can swap the tool without losing the reason.

## Frequently asked questions

### Will AI reduce the need for specialist engineers?

It reduces the need for people defined by a single layer of the stack, because AI makes it easier to work across layers. Deep experts remain essential where very few people understand how something works.

### How do you design software that survives tool changes?

Put stable contracts at the boundaries, keep business logic independent of any single runtime or framework, contain each tool's assumptions, and treat AI models and agents as replaceable components.

### What makes an engineer adaptable?

Understanding why a system is built the way it is, not only how to use the current tools, and being willing to question whether those tools are still the right choice.

### What is evolutionary architecture?

Evolutionary architecture is an approach that expects change and designs for it, using clear boundaries and automated checks so a system can change safely over time.

## Related principles

- **[Optimize for the whole](/perspectives/systems-thinking/optimize-for-the-whole/).** Why locally optimal team decisions add up to a slower company, how to look at your work from a wider view, and why this is about breadth, not seniority.
- **[Paved paths over local stacks](/perspectives/systems-thinking/paved-paths/).** What a paved path is in platform engineering, why team-by-team tech stacks stop working once AI agents cross systems, and how to build one teams want.

## Go deeper

My book *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers how contracts at the boundaries let a company change its tools without losing what it knows. It is [available to pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).

For the bigger picture, start with [why systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/).
