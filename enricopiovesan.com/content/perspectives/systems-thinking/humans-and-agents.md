---
title: "Designing Systems for Humans and Agents Working Together"
seoTitle: "Humans and AI Agents Working Together | Systems Thinking"
description: "How to divide work between people and AI agents, balance velocity against risk, and give agents the context they need to work well across a system."
layout: section.njk
sectionGroup: systems-thinking
breadcrumb:
  - href: /architecture-for-ai-agents/
    label: Thinking
  - href: /perspectives/systems-thinking/
    label: Systems thinking
  - label: "Humans and agents together"
permalink: /perspectives/systems-thinking/humans-and-agents/
canonical: https://enricopiovesan.com/perspectives/systems-thinking/humans-and-agents/
ogTitle: "Designing Systems for Humans and Agents Working Together"
ogDescription: "How to divide work between people and AI agents, balance velocity against risk, and give agents the context they need to work well across a system."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What should humans do when AI agents write the code?"
    a: "People choose which problems are worth solving, decide where the boundaries go, and judge whether the result is good enough. Both people and agents do the building."
  - q: "How do you manage the risk of many agents contributing?"
    a: "Limit what each agent can reach, make changes small and reversible, record what each agent did and why, and concentrate human review on the changes with the largest possible impact."
  - q: "What context do AI agents need to work well?"
    a: "Agents work better with explicit contracts, a clear design language, worked examples, and stated constraints. The more of the system's rules they can read, the less they have to guess."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/) (Apress). Part of [Systems thinking in the AI era](/perspectives/systems-thinking/).*

The question I hear most from engineering leaders is how much of the work agents should do. I think it is the wrong question. The better question is how to design a system where many agents and many people work on the same codebase, and the organization can still understand what happened and why.

Picture a future where so many agents contribute that no single person can read every change. That future is close for some teams. In it, you need to be able to reason about all of that work as a whole, not one change at a time.

## Who does what?

I find a simple division useful.

**People guide.** They choose which problems are worth solving, set the boundaries, and decide what good looks like. They judge whether the result has the impact it was meant to have, and whether its quality meets the bar.

**People and agents build.** Both write code, tests, documentation, and analysis. The split between them will keep changing as tools improve, and it should be decided per task, not fixed by role.

The part that stays with people is judgment about direction and quality. That is the part that depends on seeing the whole system.

## What changes when many agents contribute?

Three things become harder.

**Traceability.** When a behavior changes, you need to know which change caused it, who or what made it, and what it was trying to do. Agents need to leave that trail as clearly as people do.

**Consistency.** Many agents working in parallel will each make locally reasonable choices. Without shared rules, those choices drift apart.

**Review.** The volume of changes grows faster than the number of reviewers. Reviewing everything closely stops being possible.

Each of these is a systems problem. They are solved by the structure around the agents, not by better agents.

## How do you balance velocity and risk?

Agents create velocity and risk at the same time. The architecture should let people move quickly without exposing the company to an outsized downside. In practice that means:

- **Small blast radius.** Each agent can reach only what its task needs.
- **Reversible changes.** Prefer changes that can be rolled back quickly, such as feature flags and incremental releases.
- **Risk-based review.** Concentrate human attention on changes that touch money, security, personal data, or shared capabilities. Let automated checks handle the rest.
- **Clear ownership.** Every capability has an owner who decides what may change.

## What context do agents need?

Agents work better when the system tells them what it expects. The most useful context I have seen is:

- **Contracts** for each capability, stating what goes in, what must come out, and what must stay true.
- **A design language**, so interfaces and user experiences stay coherent.
- **Worked examples** of the right way to do common tasks.
- **Stated constraints**, including the ones that only senior people know today.

Giving agents this context makes their work faster and more accurate. It also helps the people who join the team next, which is a useful test. If the context would help a new engineer, it will probably help an agent.

## How do you see what agents are doing?

Treat agent activity like any other part of the system you operate. Record which agent made which change, with what instructions and what access. Watch for patterns, such as the same kind of mistake appearing across many changes, that point to a missing rule. Feed those patterns back into the contracts and guardrails.

That loop, from observed mistakes to encoded rules, is how a system with many agents gets better over time instead of drifting.

## Frequently asked questions

### What should humans do when AI agents write the code?

People choose which problems are worth solving, decide where the boundaries go, and judge whether the result is good enough. Both people and agents do the building.

### How do you manage the risk of many agents contributing?

Limit what each agent can reach, make changes small and reversible, record what each agent did and why, and concentrate human review on the changes with the largest possible impact.

### What context do AI agents need to work well?

Agents work better with explicit contracts, a clear design language, worked examples, and stated constraints. The more of the system's rules they can read, the less they have to guess.

## Go deeper

- [Systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/), the essay that ties the ten principles together
- *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers what a company has to change so agents can work alongside its people safely. [Pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).
- [Architecture for AI agents](/architecture-for-ai-agents/), the hub for how agents change software architecture
