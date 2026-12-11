---
title: "Zoom Out One Level: Four Systems Thinking Questions Before You Build"
seoTitle: "4 Systems Thinking Questions to Ask Before You Build"
description: "A simple systems thinking habit for engineers: four questions to ask before building a feature, so local work becomes shared capability without stalling."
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
ogTitle: "Zoom Out One Level: Four Systems Thinking Questions Before You Build"
ogDescription: "A simple systems thinking habit for engineers: four questions to ask before building a feature, so local work becomes shared capability without stalling."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What does it mean to zoom out one level?"
    a: "It means looking at a task from one step above before building it: the bigger problem it belongs to, the similar cases around it, and whether it could become a shared capability."
  - q: "What questions should engineers ask before building a feature?"
    a: "What bigger problem does this solve? Will this approach work beyond this one case? Could it be a shared capability? Is it one of the most important problems to solve right now?"
  - q: "How do you avoid analysis paralysis?"
    a: "Time box it. A few minutes for a small task, an hour for a large one. You are deciding the next step, not the whole strategy."
  - q: "Is this habit only for senior engineers?"
    a: "No. Anyone can ask these questions, and engineers who start early tend to grow faster because they understand why things are built the way they are."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/). One of ten principles in the [systems thinking series](/perspectives/systems-thinking/).*

When an agent can build a feature in an afternoon, the pull to just build it is strong. The request is clear. The tool is ready. It will work.

The cost of that habit does not show up right away. It shows up six months later, when someone discovers the same feature living in four slightly different forms across the company, each with its own bugs.

The fix is small. Before you build, take one beat and zoom out one level.

> **In short:** Before building, take one beat and zoom out one level. Ask what bigger problem this solves, whether your approach works beyond this one case, whether it belongs on a shared platform, and whether it is worth doing at all. Then time box it and move on.

## Why only one level?

Because zooming out too far is useless. If you try to solve the whole company's strategy before writing a line of code, you will never ship anything, and you will annoy everyone around you.

One level is enough. It means looking at the team next to yours, the product next to yours, or the capability one step above the one you were asked to build. That small move is usually enough to spot the bigger problem and the other people who have it too.

## What are the four questions?

**1. What is the bigger problem this solves?** A request to add a discount field is often really about how pricing rules get defined and changed. Knowing that changes how you build the field.

**2. Will my approach work beyond this one case?** If the same logic will be needed in the web app, the mobile app, and an AI agent, build it once in a form that runs in all three. That is the core idea behind [Universal Microservices Architecture](/uma/).

**3. Could this be a capability on a shared platform?** If other teams will need it, it might belong on the [platform](/perspectives/systems-thinking/platform-leverage/) instead of inside your service. That does not mean you build the platform version alone. It means you talk to the platform owners before you build a private copy.

**4. Is this one of the most important problems to solve?** Sometimes the honest answer is no. Being able to build something quickly is not a reason to build it.

## How do you keep it from slowing you down?

These questions are a checkpoint, not a process. Three rules keep them light.

**Time box it.** Minutes for a small task. Maybe an hour for a large one. Never weeks.

**Decide only the next step.** You do not need the full design. You need to choose between building locally, building it as a shared capability, or using something that already exists.

**Move on.** If the answers are still fuzzy when time is up, build the simplest version that does not block a shared one later.

Staying in question mode too long is its own failure. The goal is to build better, not to stop building.

## What does this look like on a real task?

Here is an illustrative case. A team is asked to add an eligibility check for a new offer in checkout. Building it inside the checkout service would take a day.

They zoom out one level and notice that eligibility rules also live in the marketing system and in a support tool, each written differently. The bigger problem is that eligibility has no single home. So they build the new check as a small capability with a clear contract, and agree with the other two teams to move their rules over time.

The first version takes two days instead of one. The next three rules take an hour each, and for the first time all three systems agree on who is eligible.

## Why is this systems thinking?

Systems thinking is the habit of looking at relationships before parts. Zooming out one level is the smallest practical version of that habit. You are simply asking where your work sits in the larger system before you add to it. It takes a minute, and it is one of the cheapest ways I know to keep a fast-moving codebase from turning into a pile of copies.

## Frequently asked questions

### What does it mean to zoom out one level?

It means looking at a task from one step above before building it: the bigger problem it belongs to, the similar cases around it, and whether it could become a shared capability.

### What questions should engineers ask before building a feature?

What bigger problem does this solve? Will this approach work beyond this one case? Could it be a shared capability? Is it one of the most important problems to solve right now?

### How do you avoid analysis paralysis?

Time box it. A few minutes for a small task, an hour for a large one. You are deciding the next step, not the whole strategy.

### Is this habit only for senior engineers?

No. Anyone can ask these questions, and engineers who start early tend to grow faster because they understand why things are built the way they are.

## Related principles

- **[Platforms give leverage](/perspectives/systems-thinking/platform-leverage/).** What platform thinking means, why platforms matter more when AI multiplies how much teams build, how to measure leverage, and why most platforms fail.
- **[Optimize for the whole](/perspectives/systems-thinking/optimize-for-the-whole/).** Why locally optimal team decisions add up to a slower company, how to look at your work from a wider view, and why this is about breadth, not seniority.

## Go deeper

My book *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers how to find the capabilities a company keeps rebuilding and turn them into contracts. It is [available to pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).

For the bigger picture, start with [why systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/).
