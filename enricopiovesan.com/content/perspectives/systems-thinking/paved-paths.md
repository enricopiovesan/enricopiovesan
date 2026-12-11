---
title: "Paved Paths: Why Local Stacks Break When AI Agents Arrive"
seoTitle: "Paved Paths in Platform Engineering | Systems Thinking"
description: "What a paved path is in platform engineering, why team-by-team tech stacks stop working once AI agents cross systems, and how to build one teams want."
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
ogTitle: "Paved Paths: Why Local Stacks Break When AI Agents Arrive"
ogDescription: "What a paved path is in platform engineering, why team-by-team tech stacks stop working once AI agents cross systems, and how to build one teams want."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What is a paved path in platform engineering?"
    a: "A paved path, sometimes called a golden path, is the supported default route for building and running software in a company. Identity, deployment, observability, and data access are already wired in, so a team starts from a tested base."
  - q: "Is a paved path the same as a golden path?"
    a: "Mostly yes. Both describe a well-supported default way to build. I prefer paved path because it suggests something you can leave when you need to, not something you are required to follow."
  - q: "Do paved paths take away team autonomy?"
    a: "No. Teams can still leave the path for a real reason. The path makes the common case cheap and makes the cost of going your own way visible."
  - q: "Why do AI agents need paved paths?"
    a: "Useful agents work across several systems. When every team built its own stack, the agent meets a different way to authenticate, deploy, and read data in every one, and it has nobody to ask which conventions matter."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/). One of ten principles in the [systems thinking series](/perspectives/systems-thinking/).*

Picture an agent asked to answer a simple question: how many customers upgraded last month? To answer it, the agent has to sign in to the billing system, read from the customer database, and check the analytics warehouse. Three systems. Three teams. Three completely different ways of doing the same basic things.

For a person who has been at the company for five years, that is a normal Tuesday. For an agent, it is a minefield.

This is the cost of local stacks, and it is why I think paved paths have moved from a nice idea in platform engineering to a requirement for any company that wants AI agents to do real work.

> **In short:** A paved path is the default route through your platform, with identity, deployment, observability, and data access already solved. Local stacks were a fair trade when people stayed inside one team. AI agents cross every system, so each bespoke stack becomes a dialect they have to guess at.

## What is a paved path?

A paved path is the supported, default way to build and run software in your company. It comes with the common decisions already made: how services authenticate, how they deploy and roll back, where logs and metrics go, and how they read shared data. A team that takes the path starts from a tested base and spends its time on the part of the problem that is actually theirs.

The important word is default. A paved path does not ban other routes. It makes one route so much easier than the others that most teams take it without being told.

## Why did local stacks make sense?

I want to be fair to local stacks, because for a long time they were the right call.

When a team picks its own queue, its own database, and its own deployment scripts, it moves fast. Nobody waits for a central group. The people who chose the tools also run them, so they know every quirk. As long as those people stay close to the system, being different from the rest of the company costs very little.

The cost shows up at the seams. Every integration between two homegrown stacks is custom work. Every engineer who changes teams has to relearn the basics. Every security review starts from scratch. Most companies absorbed those costs because they grew slowly.

## Why do local stacks break when AI agents arrive?

Agents do not stay inside one team. The agents worth building are the ones that cross boundaries: read here, call a capability there, open a change somewhere else. Every crossing is a place where the agent has to understand a local convention.

With a dozen local stacks, that means a dozen ways to authenticate, a dozen meanings for a field called `status`, and no shared idea of which data is the source of truth. A person would ask a colleague. An agent guesses, and it guesses with total confidence.

That is the real problem. A confident wrong answer is much more expensive than an obvious failure, because nobody goes looking for it.

## What belongs on the paved path?

Start with the building blocks almost every team needs, and that hurt the most when everyone builds their own:

- **Identity and access.** One way for people and agents to prove who they are and what they may touch.
- **Deployment.** One way to package, release, and roll back.
- **Observability.** One place to see what happened and why.
- **Data access.** Clear interfaces to the [source of truth data](/perspectives/systems-thinking/source-of-truth-data/), with owners named.
- **Discovery.** A registry where capabilities declare what they do, so nobody rebuilds what already exists.

A simple test helps. If three teams have built three different answers to the same problem, your platform has a gap.

## How do you build a paved path teams actually use?

Not with a mandate. Mandates get you compliance, which looks like adoption until you check how many teams quietly kept their old setup.

The paths that win are the ones teams pick because they are faster. That means a new service on the path should reach production in hours, not weeks. It means you publish, in plain language, what a team gets for free by taking the path. And it means you let teams leave, as long as they write down why. Those notes are your roadmap. Every reason someone left the path is a feature the path is missing.

## What does this ask of architects?

It asks for a specific kind of attention. Someone has to look across all the business domains and notice that billing, onboarding, and analytics are each building the same three things underneath. Then they have to turn those three things into one capability everyone can trust.

That skill leans on distributed systems and infrastructure thinking more than on deep knowledge of any single domain. It is systems thinking pointed at the organization itself.

## Does domain expertise still matter?

Absolutely. Platform thinking adds to domain expertise. It does not replace it.

The paved path covers the shared base. Domain teams still own the parts that make the product worth buying. If anything, a good path frees your domain experts to spend more time on the domain, which is where they wanted to be all along.

## Frequently asked questions

### What is a paved path in platform engineering?

A paved path, sometimes called a golden path, is the supported default route for building and running software in a company. Identity, deployment, observability, and data access are already wired in, so a team starts from a tested base.

### Is a paved path the same as a golden path?

Mostly yes. Both describe a well-supported default way to build. I prefer paved path because it suggests something you can leave when you need to, not something you are required to follow.

### Do paved paths take away team autonomy?

No. Teams can still leave the path for a real reason. The path makes the common case cheap and makes the cost of going your own way visible.

### Why do AI agents need paved paths?

Useful agents work across several systems. When every team built its own stack, the agent meets a different way to authenticate, deploy, and read data in every one, and it has nobody to ask which conventions matter.

## Related principles

- **[Platforms give leverage](/perspectives/systems-thinking/platform-leverage/).** What platform thinking means, why platforms matter more when AI multiplies how much teams build, how to measure leverage, and why most platforms fail.
- **[Guardrails in the path](/perspectives/systems-thinking/guardrails/).** Why asking every builder to learn the rules fails at AI scale, how to build engineering guardrails into the path, and what guardrails AI agents need.

## Go deeper

My book *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers why a company has to become consistent before agents can work across it. It is [available to pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).

For the bigger picture, start with [why systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/).
