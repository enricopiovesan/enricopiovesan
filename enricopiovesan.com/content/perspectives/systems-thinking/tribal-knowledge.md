---
title: "From Tribal Knowledge to Encoded Knowledge"
seoTitle: "Tribal Knowledge vs Encoded Knowledge for AI Agents"
description: "Why a large organization cannot depend on the one person who knows, why AI agents make it urgent, and how to encode knowledge one capability at a time."
layout: section.njk
sectionGroup: systems-thinking
breadcrumb:
  - href: /architecture-for-ai-agents/
    label: Thinking
  - href: /perspectives/systems-thinking/
    label: Systems thinking
  - label: "Tribal knowledge to encoded knowledge"
permalink: /perspectives/systems-thinking/tribal-knowledge/
canonical: https://enricopiovesan.com/perspectives/systems-thinking/tribal-knowledge/
ogTitle: "From Tribal Knowledge to Encoded Knowledge"
ogDescription: "Why a large organization cannot depend on the one person who knows, why AI agents make it urgent, and how to encode knowledge one capability at a time."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What is tribal knowledge in software?"
    a: "Tribal knowledge is what people know about a system that is not written down anywhere: why a constraint exists, which path is safe, who owns a dependency, and what broke the last time someone changed it."
  - q: "Why is tribal knowledge a problem for AI agents?"
    a: "An agent cannot ask the person who knows. It reads the code and the documents it is given, and if the knowledge is not there, it produces output that looks right and violates rules nobody wrote down."
  - q: "Where should a team start encoding knowledge?"
    a: "With the capability that breaks most often when someone new touches it. That is where the gap between what the code says and what people know is largest."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/) (Apress). Part of [Systems thinking in the AI era](/perspectives/systems-thinking/).*

Every large organization runs on knowledge that is not written down. Why this service retries three times and not five. Why that field can never be null even though the schema allows it. Which team to call before changing a shared dependency. The people who know carry it, and everyone else finds them when they need it.

In a company of a few dozen people, that works. In a company of thousands, it does not. You cannot depend on finding the one person who knows, because there are too many questions, too few of those people, and some of them have left.

## What counts as tribal knowledge?

In my experience it falls into a few kinds:

- **The reason behind a constraint.** The code enforces a rule, but nobody wrote down why, so nobody knows whether it is still needed.
- **Unwritten invariants.** Things that must stay true, such as two values always matching, that no test checks.
- **Ownership and dependencies.** Who owns a capability, and who depends on its current behavior.
- **Safe paths.** Which way of doing something is supported, and which one only appears to work.
- **History.** What broke the last time someone touched this, and what was learned.

## Was this already a problem before AI?

Yes. It made onboarding slow, because new engineers had to learn the system by asking. It made incidents worse, because the person who understood the failure was often asleep or gone. It made change risky, because nobody could be sure what a change would break.

Most organizations knew this and kept postponing the fix. Writing it down never felt urgent compared to the next feature.

## Why do agents make it urgent?

An agent cannot ask. It reads the code and whatever documents it is given, and it produces a change that satisfies the request. If the constraint that matters lives only in someone's memory, the agent will not see it. The output will look correct, pass the tests, and break the rule.

Multiply that by the number of changes agents produce in a week, and tribal knowledge stops being an onboarding problem. It becomes a correctness problem.

I find it useful to treat the arrival of agents as the reason to finally do the work that teams already knew they needed. The investment has not changed much. The cost of not making it has.

## How do you encode knowledge without a rewrite?

You do not need to document everything at once. You need to move the most important knowledge into forms that people and agents can read, one capability at a time.

- **Contracts.** For each capability, state what goes in, what must come out, what must stay true, and why. A contract that a pipeline checks stays accurate as the code changes. Documentation does not.
- **Decision records.** When you make an architectural choice, write down the reason and the alternatives you rejected, in the repository, next to the code.
- **Runbooks as code.** Turn the steps people follow during incidents into scripts and checks.
- **Ownership in the registry.** Make it possible to find who owns a capability without asking around.

## Where should you start?

Start with the capability that breaks most often when someone new touches it. That is the place where the gap between what the code says and what people know is widest. Sit with the people who understand it, write down what they know, turn as much of it as possible into checks, and repeat with the next capability.

After a few rounds, you will notice that new people and agents make fewer mistakes in the parts you encoded. That is the signal the work is paying off.

## How does this connect to systems thinking?

Tribal knowledge is knowledge about relationships: between parts of the system, between teams, between a rule and the event that created it. Systems thinking is the habit of seeing those relationships. Encoding knowledge is the step that makes them visible to everyone, including the agents that now work in the system.

## Frequently asked questions

### What is tribal knowledge in software?

Tribal knowledge is what people know about a system that is not written down anywhere: why a constraint exists, which path is safe, who owns a dependency, and what broke the last time someone changed it.

### Why is tribal knowledge a problem for AI agents?

An agent cannot ask the person who knows. It reads the code and the documents it is given, and if the knowledge is not there, it produces output that looks right and violates rules nobody wrote down.

### Where should a team start encoding knowledge?

With the capability that breaks most often when someone new touches it. That is where the gap between what the code says and what people know is largest.

## Go deeper

- [Systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/), the essay that ties the ten principles together
- *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers this exact problem: moving what a company knows out of people's heads and into contracts, one capability at a time. [Pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).
- [Contract-Driven AI Development](/c-dad/), the framework behind encoding intent as contracts
