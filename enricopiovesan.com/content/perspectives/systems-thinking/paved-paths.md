---
title: "Paved Paths Over Local Stacks: Systems Thinking for Platforms"
seoTitle: "Paved Paths vs Local Stacks | Systems Thinking for AI"
description: "Why local stacks break once AI agents work across systems, what belongs on a paved path, and what platform thinking asks of software architects."
layout: section.njk
sectionGroup: systems-thinking
breadcrumb:
  - href: /architecture-for-ai-agents/
    label: Thinking
  - href: /perspectives/systems-thinking/
    label: Systems thinking
  - label: "Paved paths over local stacks"
permalink: /perspectives/systems-thinking/paved-paths/
canonical: https://enricopiovesan.com/perspectives/systems-thinking/paved-paths/
ogTitle: "Paved Paths Over Local Stacks: Systems Thinking for Platforms"
ogDescription: "Why local stacks break once AI agents work across systems, what belongs on a paved path, and what platform thinking asks of software architects."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What is a paved path in software engineering?"
    a: "A paved path is the default route through a platform. It comes with the common choices already made, such as identity, deployment, observability, and data access, so a team can start building on a tested base instead of assembling its own."
  - q: "Do paved paths remove team autonomy?"
    a: "No. Teams can still leave the path when they have a real reason. The path makes the common case cheap, and leaving it makes the cost of a bespoke choice visible instead of hidden."
  - q: "Why do AI agents need paved paths?"
    a: "An agent that works across several systems has to learn every interface it touches. When each team built its own stack, the agent faces a different dialect in every system. A shared path gives it one way to authenticate, deploy, and read data."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/) (Apress). Part of [Systems thinking in the AI era](/perspectives/systems-thinking/).*

For a long time the fastest way for a team to ship was to pick whatever stack solved its own problem. A team needed a queue, so it chose one. It needed a data store, so it chose another. Nobody had to wait for a central group, and the local result was often good.

I do not think that was a mistake at the time. It was a reasonable trade between speed and consistency. What changed is the cost of the inconsistency, and AI agents are the reason it changed.

## What is a paved path?

A paved path is the route through your platform that has the common decisions already made. Identity and access are wired in. Deployment works the same way for everyone. Logs, metrics, and traces land in the same place. Data is read through the same interfaces. A team that takes the path starts from a tested base and spends its time on the part of the problem that is actually theirs.

The word that matters is default. A paved path does not forbid other routes. It makes one route so much easier than the alternatives that most teams take it without being told to.

## Why did local stacks make sense before AI?

Local stacks optimize for the team that builds them. The people who chose the tools also run them, know their quirks, and carry the knowledge of why each choice was made. As long as the same people stay close to the system, the cost of being different from the rest of the company is small and mostly invisible.

The hidden cost shows up at the seams. Every integration between two bespoke stacks is custom work. Every engineer who moves between teams has to relearn the basics. Every security review starts from zero. Those costs were real before AI, but they grew slowly, and most organizations absorbed them.

## Why do local stacks break when agents arrive?

An agent does not stay inside one team. The useful agents are the ones that cross systems: they read data from one place, call a capability in another, and open a change in a third. Each crossing is a place where the agent has to understand a local convention.

When every team built its own stack, the agent faces a different dialect in every system. A different way to authenticate. A different meaning for the same field. A different idea of what counts as the source of truth. The agent cannot ask the person who made the choice, so it guesses, and a confident guess is worse than an obvious failure.

Consistent interfaces and source of truth data are what make cross-system work possible. A collection of local stacks makes both hard to provide.

## What belongs on the paved path?

I start with the building blocks that almost every team needs and that cause the most damage when each team builds its own:

- **Identity and access.** One way for people and agents to prove who they are and what they may touch.
- **Deployment and runtime.** One way to package, release, and roll back.
- **Observability.** One place to see what a system did and why.
- **Data access.** Clear interfaces to the data that is the source of truth, with ownership declared.
- **Contracts and discovery.** A registry where capabilities declare what they do, so people and agents can find them instead of rebuilding them.

The goal is to solve each of these once. If three teams have built three different answers to the same problem, the platform has a gap to close.

## How do you build a paved path without a mandate?

Mandates produce compliance, not adoption. The paths that work are the ones teams choose because they are faster. A few practices help:

- Make the first production deploy on the path take hours, not weeks.
- Publish what the path gives a team for free, in concrete terms.
- Let teams leave the path, and ask them to write down why. Those notes are the roadmap for the next version of the path.
- Measure adoption honestly. A path that nobody takes is telling you something.

## What does this ask of architects?

It asks for people who look across all the business domains and find the shared building blocks underneath them. That is a different skill from knowing one domain deeply. It leans on distributed systems and infrastructure thinking: how parts connect, where state lives, what happens when one dependency slows down.

This is systems thinking applied to the organization itself. The architect's job is to see that the billing team, the onboarding team, and the analytics team are all building the same three things, and to turn those three things into one capability that everyone can trust.

## Does domain expertise still matter?

Yes. Platform thinking adds to domain expertise. It does not replace it. The paved path covers the shared base, and the domain teams still own the parts that make their product different. A good platform frees domain experts to spend more of their time on the domain.

The mistake to avoid is treating platform work as more important than product work. The two depend on each other. A platform without domain teams has no users, and domain teams without a platform rebuild the same base over and over.

## Frequently asked questions

### What is a paved path in software engineering?

A paved path is the default route through a platform. It comes with the common choices already made, such as identity, deployment, observability, and data access, so a team can start building on a tested base instead of assembling its own.

### Do paved paths remove team autonomy?

No. Teams can still leave the path when they have a real reason. The path makes the common case cheap, and leaving it makes the cost of a bespoke choice visible instead of hidden.

### Why do AI agents need paved paths?

An agent that works across several systems has to learn every interface it touches. When each team built its own stack, the agent faces a different dialect in every system. A shared path gives it one way to authenticate, deploy, and read data.

## Go deeper

- [Systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/), the essay that ties the ten principles together
- *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers why a company has to be consistent before agents can work across it. [Pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).
- [Universal Microservices Architecture](/uma/), which treats one business capability as something defined once and run on many hosts
