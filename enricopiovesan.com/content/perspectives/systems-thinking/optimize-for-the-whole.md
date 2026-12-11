---
title: "Optimize for the Whole Organization, Not the Local Team"
seoTitle: "Optimize for the Whole Organization | Systems Thinking"
description: "Why the sum of local optimizations is not a good system, how to look at work from a wider view, and why this is about breadth, not seniority."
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
ogTitle: "Optimize for the Whole Organization, Not the Local Team"
ogDescription: "Why the sum of local optimizations is not a good system, how to look at work from a wider view, and why this is about breadth, not seniority."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What is local optimization in software organizations?"
    a: "Local optimization is when a team makes the best choice for itself without considering the effect on other teams. Each choice looks good alone, but together they can make the overall system slower or more fragile."
  - q: "How do you optimize for the broader organization?"
    a: "Ask how your work helps the teams around you, look at it from your manager's wider view, build things others can use, and leave the system easier to change than you found it."
  - q: "Is thinking about the whole organization only for leaders?"
    a: "No. It is about breadth of view, not seniority. An engineer early in their career can ask how a change affects adjacent teams, and that habit is often what makes them effective later."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/) (Apress). Part of [Systems thinking in the AI era](/perspectives/systems-thinking/).*

A system made of locally optimal parts is rarely a good system. Each team chooses what is best for its own goals, and the result can be duplicated effort, incompatible interfaces, and a company that moves slower than any of its teams.

This is one of the oldest ideas in systems thinking, and AI makes it sharper. When every team can build more with agents, local optimization produces more local results, faster. The gaps between teams grow at the same speed.

## Why does the sum of local choices go wrong?

Local choices ignore the connections. A team that picks its own data format saves time this quarter and costs every team that integrates with it later. A team that builds its own version of a shared capability ships faster and leaves the company with two versions to maintain. Each decision was correct for the team that made it.

The cost is real, but nobody sees it on their own dashboard. That is why it keeps happening.

## How do you look at work from a wider view?

A practical way is to imagine your work from your manager's position. Your manager sees your team and the teams next to it. They see how the parts add up, or fail to. Asking how your work looks from there changes what you notice.

A few questions help:

- How does this help my manager and my colleagues, not only my own team?
- Which adjacent functions does this touch, and what do they need from it?
- How do the pieces my team and the next team are building add up? Are they more than the sum of their parts, or less?
- Could someone else use what I am building?

## What does it mean to leave the system better?

Every change is a chance to make the next change easier or harder. Leaving the system better means building things that are useful to others, with clear interfaces and documented intent, so the next person or agent can build on them instead of around them.

It also means fixing the small things you see on the way. A missing contract, an unclear name, an undocumented constraint. These are cheap to fix when you are already there and expensive to find later.

## Is this about seniority?

No. It is about breadth. Senior people are expected to think this way, but the habit does not depend on a title. An engineer in their first year who asks how a change affects the team next door is already doing it.

In my experience, the engineers who grow fastest are often the ones who started looking at the wider system early. They understood why decisions were made, not only what to build.

## How do organizations make this practical?

Individuals can build the habit, but the organization has to support it. A few things matter:

- **Shared goals** that reward outcomes for the whole system, not only for one team.
- **Visible costs.** Make duplication and integration pain visible, so local choices show their wider effect.
- **Time for shared work.** Contributing to a platform or fixing a shared capability should count as real work.
- **A principle that is stated out loud.** Do what is right for the broader organization, not only what is right locally. Say it often enough that people use it to settle trade-offs.

## Frequently asked questions

### What is local optimization in software organizations?

Local optimization is when a team makes the best choice for itself without considering the effect on other teams. Each choice looks good alone, but together they can make the overall system slower or more fragile.

### How do you optimize for the broader organization?

Ask how your work helps the teams around you, look at it from your manager's wider view, build things others can use, and leave the system easier to change than you found it.

### Is thinking about the whole organization only for leaders?

No. It is about breadth of view, not seniority. An engineer early in their career can ask how a change affects adjacent teams, and that habit is often what makes them effective later.

## Go deeper

- [Systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/), the essay that ties the ten principles together
- *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers why a company has to be designed as one system before agents can help it move faster. [Pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).
- [Zoom out one level before you build](/perspectives/systems-thinking/zoom-out/), the habit that makes this practical
