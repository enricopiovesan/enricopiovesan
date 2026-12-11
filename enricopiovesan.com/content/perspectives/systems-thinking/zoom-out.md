---
title: "Zoom Out One Level Before You Build"
seoTitle: "Zoom Out One Level: A Systems Thinking Habit for Engineers"
description: "Four questions to ask before building a feature, how they turn local work into shared capabilities, and how to avoid getting stuck in analysis."
layout: section.njk
sectionGroup: systems-thinking
breadcrumb:
  - href: /architecture-for-ai-agents/
    label: Thinking
  - href: /perspectives/systems-thinking/
    label: Systems thinking
  - label: "Zoom out one level"
permalink: /perspectives/systems-thinking/zoom-out/
canonical: https://enricopiovesan.com/perspectives/systems-thinking/zoom-out/
ogTitle: "Zoom Out One Level Before You Build"
ogDescription: "Four questions to ask before building a feature, how they turn local work into shared capabilities, and how to avoid getting stuck in analysis."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What does it mean to zoom out one level?"
    a: "Before building a feature, take a moment to look at the problem from one level above: the bigger problem it belongs to, the other use cases that look similar, and whether the work could become a shared capability."
  - q: "How do you avoid analysis paralysis?"
    a: "Time box the questions. A few minutes to an hour is usually enough. The goal is a better decision about the next step, not a complete strategy."
  - q: "Is this only for senior engineers?"
    a: "No. Anyone can ask the four questions. The habit matters more than the title, and it often helps most early in a career."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/) (Apress). Part of [Systems thinking in the AI era](/perspectives/systems-thinking/).*

When AI can build a feature in an afternoon, the temptation is to build it right away. The request is clear, the tool is ready, and the result will work. The cost of that habit only shows up later, when the same feature exists in four slightly different forms across the company.

The habit I recommend is simple. Before building, take one beat and zoom out one level.

## Why one level?

Zooming out too far is not useful. If you try to solve the whole company's strategy before writing a line of code, you will never ship anything. Zooming out one level is enough to see the problem your feature belongs to, and the other people who probably have the same problem.

One level means looking at the team next to yours, the product next to yours, or the capability one step up from the one you are building. It is a small move with a large effect.

## What are the four questions?

**What is the bigger problem this solves?** A request to add a discount field is often part of a larger problem, such as how pricing rules are defined and changed. Knowing that changes how you build the field.

**Will my approach scale across more than this one use case?** If the same logic will be needed in the web app, the mobile app, and an AI agent, build it once in a form that can run in all three. That is the core idea of [Universal Microservices Architecture](/uma/).

**Could this be a capability contributed to a shared platform?** If other teams will need it, it may belong on the platform instead of inside your service. That does not mean you have to build the platform version alone. It means you should talk to the people who own the platform before you build a private one.

**Is this one of the most important problems to solve?** Sometimes the honest answer is no. Building quickly is not a reason to build something that does not matter.

## How do you keep this from slowing you down?

The questions are a checkpoint, not a process. A few rules keep them light:

- **Time box it.** Spend minutes, not weeks. For a large piece of work, an hour may be right.
- **Decide the next step only.** You do not need to settle the whole design. You need to choose between building it locally, building it as a shared capability, or using one that already exists.
- **Move on.** If the answers are unclear after the time box, build the simplest version that does not block a shared version later.

Staying in the questioning state too long is its own failure. The point is to build better, not to stop building.

## What does this look like in practice?

Imagine a team is asked to add an eligibility check for a new offer in its checkout flow. Building it inside the checkout service would take a day.

Zooming out one level, the team notices that eligibility rules also exist in the marketing system and in a support tool, each implemented differently. The bigger problem is that eligibility has no single home. The team decides to build the new check as a small, well-defined capability with a contract, and asks the other two teams to move their rules into it over time.

The first version took two days instead of one. The next three eligibility rules took an hour each, and the three systems now agree.

## Why is this systems thinking?

Systems thinking is the habit of looking at relationships before parts. Zooming out one level is the smallest practical version of that habit. It asks where your work sits in the larger system before you add to it.

## Frequently asked questions

### What does it mean to zoom out one level?

Before building a feature, take a moment to look at the problem from one level above: the bigger problem it belongs to, the other use cases that look similar, and whether the work could become a shared capability.

### How do you avoid analysis paralysis?

Time box the questions. A few minutes to an hour is usually enough. The goal is a better decision about the next step, not a complete strategy.

### Is this only for senior engineers?

No. Anyone can ask the four questions. The habit matters more than the title, and it often helps most early in a career.

## Go deeper

- [Systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/), the essay that ties the ten principles together
- *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers how to find the capabilities a company keeps rebuilding and turn them into contracts. [Pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).
- [Platforms give leverage](/perspectives/systems-thinking/platform-leverage/), on what happens when those shared capabilities exist
