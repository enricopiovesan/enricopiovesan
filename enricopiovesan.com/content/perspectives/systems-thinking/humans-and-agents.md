---
title: "Humans and AI Agents Working Together: How to Design the System"
seoTitle: "Humans and AI Agents Working Together | Systems Thinking"
description: "How to divide work between people and AI agents, balance speed against risk, and give agents the context they need when many contribute to one codebase."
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
ogTitle: "Humans and AI Agents Working Together: How to Design the System"
ogDescription: "How to divide work between people and AI agents, balance speed against risk, and give agents the context they need when many contribute to one codebase."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What should humans do when AI agents write code?"
    a: "People decide which problems are worth solving, set the boundaries, and judge whether the result is good enough and has real impact. People and agents both do the building."
  - q: "How do you manage the risk of many AI agents contributing?"
    a: "Limit what each agent can reach, keep changes small and reversible, record what each agent did and why, and focus human review on changes with the biggest possible impact."
  - q: "What context do AI agents need to work well?"
    a: "Agents do better with explicit contracts, a clear design language, worked examples, and stated constraints. The more of the system's rules they can read, the less they guess."
  - q: "Will AI agents replace software engineers?"
    a: "I do not think so. They change what engineers spend time on. Judgment about direction, boundaries, and quality becomes a larger share of the job."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/). One of ten principles in the [systems thinking series](/perspectives/systems-thinking/).*

The question I hear most from engineering leaders right now is some version of "how much should we let the agents do?"

I understand why people ask it. I also think it is the wrong question. The more useful one is this: how do you design a system where many agents and many people work in the same codebase, and the company can still understand what happened and why?

That second question gets more pressing every month. Some teams are already at the point where so many agents contribute that no single person reads every change. The work still has to add up to something coherent.

> **In short:** People choose the problems and judge the results. People and agents both do the building. When many agents contribute at once, you need to reason about their work as a whole, which takes traceability, small blast radius, and context the agents can read.

## Who does what?

I find a simple split useful, and it has held up well so far.

**People guide.** They choose which problems are worth solving. They set boundaries and decide what good looks like. At the end, they judge two things: did this have the impact we wanted, and is the quality where it needs to be?

**People and agents build.** Both write code, tests, documentation, and analysis. The exact split will keep moving as tools improve, so decide it task by task instead of fixing it by job title.

What stays with people is judgment about direction and quality. Not coincidentally, that is the part that depends on seeing the whole system.

## What gets harder when many agents contribute?

Three things.

**Traceability.** When something changes, you need to know which change caused it, who or what made it, and what it was trying to do. Agents need to leave as clear a trail as a careful engineer does.

**Consistency.** Ten agents working in parallel will each make sensible local choices. Without shared rules, those choices drift apart, and the codebase slowly becomes ten codebases.

**Review.** The number of changes grows much faster than the number of reviewers. Reading everything closely stops being an option.

None of these are solved by smarter agents. They are solved by the structure you put around them.

## How do you balance speed and risk?

Agents bring speed and risk in the same package. The goal of the architecture is to let people move quickly without exposing the company to a large downside. In practice that looks like four habits.

Keep the **blast radius small**, so each agent can reach only what its task needs. Prefer **reversible changes**, like feature flags and gradual rollouts, so mistakes are cheap to undo. Use **risk-based review**, where people look closely at changes that touch money, security, personal data, or shared capabilities, and automated checks handle the rest. And keep **ownership clear**, so every capability has someone who decides what may change. The [guardrails](/perspectives/systems-thinking/guardrails/) you build into the path do a lot of this work for you.

## What context do agents need?

Agents work better when the system tells them what it expects. The most useful context I have seen comes in four forms: **contracts** that state what each capability takes, returns, and must keep true, **a design language** so interfaces stay coherent, **worked examples** of the right way to do common tasks, and **stated constraints**, especially the ones that today live only in senior engineers' heads.

There is a nice side effect here. Almost all of that context also helps the next person who joins your team. I use that as a test. If it would help a new engineer in their first week, it will probably help an agent too.

## How do you see what agents are doing?

Treat agent activity like any other part of the system you run. Record which agent made which change, with what instructions and what access. Then look for patterns. If the same kind of mistake shows up across many changes, it usually points to a rule nobody wrote down.

Write that rule into the contracts and guardrails, and the mistake stops. That loop, from observed mistake to encoded rule, is how a codebase with many agents gets better over time instead of slowly drifting apart.

## Frequently asked questions

### What should humans do when AI agents write code?

People decide which problems are worth solving, set the boundaries, and judge whether the result is good enough and has real impact. People and agents both do the building.

### How do you manage the risk of many AI agents contributing?

Limit what each agent can reach, keep changes small and reversible, record what each agent did and why, and focus human review on changes with the biggest possible impact.

### What context do AI agents need to work well?

Agents do better with explicit contracts, a clear design language, worked examples, and stated constraints. The more of the system's rules they can read, the less they guess.

### Will AI agents replace software engineers?

I do not think so. They change what engineers spend time on. Judgment about direction, boundaries, and quality becomes a larger share of the job.

## Related principles

- **[Guardrails in the path](/perspectives/systems-thinking/guardrails/).** Why asking every builder to learn the rules fails at AI scale, how to build engineering guardrails into the path, and what guardrails AI agents need.
- **[Tribal knowledge to encoded knowledge](/perspectives/systems-thinking/tribal-knowledge/).** What tribal knowledge is, why a large company cannot rely on the one person who knows, why AI agents make it urgent, and how to encode it step by step.

## Go deeper

My book *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers what a company has to change so agents can work alongside its people safely. It is [available to pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).

For the bigger picture, start with [why systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/).
