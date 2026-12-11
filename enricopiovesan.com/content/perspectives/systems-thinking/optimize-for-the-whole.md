---
title: "Optimize for the Whole Organization, Not Just Your Team"
seoTitle: "Local vs Global Optimization in Engineering Teams"
description: "Why locally optimal team decisions add up to a slower company, how to look at your work from a wider view, and why this is about breadth, not seniority."
layout: section.njk
sectionGroup: systems-thinking
breadcrumb:
  - href: /architecture-for-ai-agents/
    label: Thinking
  - href: /perspectives/systems-thinking/
    label: Systems thinking
  - label: "Optimize for the whole"
permalink: /perspectives/systems-thinking/optimize-for-the-whole/
canonical: https://enricopiovesan.com/perspectives/systems-thinking/optimize-for-the-whole/
ogTitle: "Optimize for the Whole Organization, Not Just Your Team"
ogDescription: "Why locally optimal team decisions add up to a slower company, how to look at your work from a wider view, and why this is about breadth, not seniority."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What is local optimization in software organizations?"
    a: "Local optimization is when a team makes the best choice for itself without weighing the effect on other teams. Each choice looks good alone, but together they can slow down or weaken the whole system."
  - q: "How do you optimize for the whole organization?"
    a: "Ask how your work helps the teams around you, look at it from your manager's wider view, build things others can reuse, and leave the system easier to change than you found it."
  - q: "Is thinking about the whole organization only for leaders?"
    a: "No. It is about breadth of view, not seniority. An engineer in their first year can ask how a change affects the team next door."
  - q: "How can a company encourage this?"
    a: "Set goals that reward outcomes for the whole system, make duplication and integration pain visible, count shared work as real work, and state the principle out loud."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/). One of ten principles in the [systems thinking series](/perspectives/systems-thinking/).*

Here is something that took me a while to really believe. You can have a company full of great teams, every one of them making smart decisions, and still end up with a slow, fragile system.

It happens because each team optimizes for itself. One picks its own data format and saves a week. Another builds its own copy of a shared capability and ships a month early. Every decision is correct for the team that made it. Add them up, and you get incompatible interfaces, duplicated work, and a company that moves slower than any single team inside it.

> **In short:** A company made of locally optimal teams is rarely a well-designed company. AI makes this sharper, because every team can now produce more, faster. Ask how your work helps the teams around you, build things others can use, and leave the system easier to change.

## What is local optimization?

Local optimization is when a part of a system improves its own results without accounting for the effect on the rest. It is one of the oldest ideas in systems thinking, and it shows up everywhere: in supply chains, in traffic, and very much in engineering organizations.

The trap is that the cost is real but lands on someone else's dashboard. That is why it keeps happening, even among people who know better.

## Why does AI make it worse?

Because AI multiplies output. When every team can build more with agents, local optimization produces more local results, faster. The gaps between teams widen at the same speed.

A team that once had time to build one bespoke integration a quarter can now build five. If nobody is looking across the teams, the company ends up with five times the seams to maintain.

## How do you look at your work from a wider view?

One trick I like is to imagine your work from your manager's chair. Your manager sees your team and the teams beside it. They see how the pieces fit together, or how they do not. Looking from there changes what you notice.

Then ask a few honest questions:

- How does this help my manager and my colleagues, not only my own team?
- Which neighboring functions does it touch, and what do they need from it?
- Do the pieces my team and the next team are building add up to more than their sum, or less?
- Could someone else use what I am building?

## What does it mean to leave the system better?

Every change is a chance to make the next change easier or harder.

Leaving the system better means building things that others can use, with clear interfaces and written intent, so the next person or agent builds on top of your work instead of around it. It also means fixing the small things you notice on the way. A missing contract. A confusing name. An undocumented rule. These are cheap to fix while you are already there and expensive to rediscover later.

## Is this about seniority?

No, and I want to be clear about that. It is about breadth.

Senior engineers are expected to think this way, but nothing about the habit requires a title. An engineer in their first year who asks how a change affects the team next door is already doing it. In my experience, the engineers who grow fastest are often the ones who started looking at the wider system early, because they understood why decisions were made, not only what to build.

## How does a company make this practical?

Individuals can build the habit, but the organization has to make room for it. A few things matter more than the rest.

Set **shared goals** that reward outcomes for the whole system, not only for one team. Make **costs visible**, so duplication and painful integrations show up somewhere leaders look. Treat **shared work as real work**, so contributing to a platform or fixing a common capability counts in reviews and promotions. And **say the principle out loud**: do what is right for the broader organization, not only what is right locally. Say it often enough that people use it to settle real trade-offs.

If you want a place to start tomorrow, try the four questions in [zoom out one level](/perspectives/systems-thinking/zoom-out/). They are the smallest version of this habit.

## Frequently asked questions

### What is local optimization in software organizations?

Local optimization is when a team makes the best choice for itself without weighing the effect on other teams. Each choice looks good alone, but together they can slow down or weaken the whole system.

### How do you optimize for the whole organization?

Ask how your work helps the teams around you, look at it from your manager's wider view, build things others can reuse, and leave the system easier to change than you found it.

### Is thinking about the whole organization only for leaders?

No. It is about breadth of view, not seniority. An engineer in their first year can ask how a change affects the team next door.

### How can a company encourage this?

Set goals that reward outcomes for the whole system, make duplication and integration pain visible, count shared work as real work, and state the principle out loud.

## Related principles

- **[Zoom out one level](/perspectives/systems-thinking/zoom-out/).** A simple systems thinking habit for engineers: four questions to ask before building a feature, so local work becomes shared capability without stalling.
- **[Designing for change](/perspectives/systems-thinking/designing-for-change/).** Why tools will keep changing, why narrow layer specialists matter less with AI, when deep expertise still wins, and how to design software that adapts.

## Go deeper

My book *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers why a company has to be designed as one system before agents can help it move faster. It is [available to pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).

For the bigger picture, start with [why systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/).
