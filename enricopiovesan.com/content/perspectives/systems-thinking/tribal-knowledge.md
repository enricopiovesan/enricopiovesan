---
title: "Tribal Knowledge: Why It Fails With AI Agents and How to Encode It"
seoTitle: "Tribal Knowledge in Software and AI | Systems Thinking"
description: "What tribal knowledge is, why a large company cannot rely on the one person who knows, why AI agents make it urgent, and how to encode it step by step."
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
ogTitle: "Tribal Knowledge: Why It Fails With AI Agents and How to Encode It"
ogDescription: "What tribal knowledge is, why a large company cannot rely on the one person who knows, why AI agents make it urgent, and how to encode it step by step."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What is tribal knowledge in software engineering?"
    a: "Tribal knowledge is what people know about a system that is not written down anywhere: why a rule exists, which path is safe, who owns a dependency, and what broke the last time someone changed it."
  - q: "Why is tribal knowledge a problem for AI agents?"
    a: "Agents cannot ask the person who knows. They read the code and documents they are given, and if the knowledge is missing, they produce changes that look right and quietly break rules nobody wrote down."
  - q: "How do you capture tribal knowledge?"
    a: "Turn it into contracts, decision records, runbooks that run as code, and clear ownership in a registry. Prefer forms that a pipeline can check, because those stay accurate as the code changes."
  - q: "Where should a team start?"
    a: "With the capability that breaks most often when someone new touches it. That is where the gap between what the code says and what people know is widest."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/). One of ten principles in the [systems thinking series](/perspectives/systems-thinking/).*

Every large company has a few people everyone goes to. You know the type. They have been around long enough to remember why the payment service retries exactly three times, why that field can never be empty even though the schema allows it, and which team will be very upset if you change the shared client library without telling them.

Those people are wonderful. They are also a single point of failure.

In a company of fifty, you can always find the person who knows. In a company of thousands, you cannot. There are too many questions, too few of those people, and some of them have already left.

> **In short:** Tribal knowledge is everything people know about a system that is not written down. It was already slowing companies down. With AI agents, it becomes a correctness problem, because agents cannot ask. The fix is to encode it one capability at a time, starting where new people break things most.

## What is tribal knowledge?

Tribal knowledge is what people know about a system that exists only in their heads. It is passed along in conversations, code reviews, and incident calls, never in a place you can search. It usually falls into five kinds:

- **Reasons.** The code enforces a rule, but nobody wrote down why, so nobody knows if it is still needed.
- **Invariants.** Things that must always be true, like two values always matching, that no test checks.
- **Ownership.** Who owns a capability, and who depends on how it behaves today.
- **Safe paths.** Which way of doing something is supported, and which one only seems to work.
- **History.** What broke last time, and what the team learned.

## Was this already a problem before AI?

Yes, and everyone knew it. It made onboarding slow, because new engineers learned the system by interrupting people. It made incidents worse, because the one person who understood the failure was asleep, on vacation, or gone. It made every change a little scary.

Most companies planned to fix it and kept postponing. Writing things down never felt as urgent as the next feature.

## Why do AI agents make it urgent?

Because an agent cannot ask.

It reads the code and whatever documents it is given. It produces a change that satisfies the request and passes the tests. If the rule that matters lives only in someone's memory, the agent never sees it. The change looks correct, ships, and quietly breaks something.

Now multiply that by the hundreds of changes agents produce in a week. Tribal knowledge stops being an onboarding annoyance and becomes a correctness problem.

Here is the useful part. The work needed to fix this has not changed much. Teams knew what they needed to write down years ago. What changed is the cost of not doing it. I find it helpful to treat the arrival of agents as the reason to finally fund the work everyone already agreed was important.

## How do you turn tribal knowledge into encoded knowledge?

You do not document everything at once. That project never finishes. You move the most important knowledge into forms that people and agents can read, one capability at a time.

**Contracts.** For each capability, state what goes in, what must come out, what must stay true, and why. A contract that a pipeline checks stays accurate as the code changes. A wiki page does not. This is the core idea behind [Contract-Driven AI Development](/c-dad/).

**Decision records.** When you make an architectural choice, write down the reason and the options you rejected. Keep it in the repository, next to the code it explains.

**Runbooks as code.** Turn the steps people follow during incidents into scripts and checks.

**Ownership in a registry.** Make it possible to find who owns a capability without asking around.

## Where should you start?

Start with the capability that breaks most often when someone new touches it. That is the place where the gap between what the code says and what people know is widest.

Sit down with the people who understand it. Write down what they know. Turn as much of it as you can into checks. Then pick the next capability and do it again.

After a few rounds you will notice something. New engineers and agents stop making the same mistakes in the parts you encoded. That is how you know the work is paying off.

## How does this connect to systems thinking?

Most tribal knowledge is knowledge about relationships: between two parts of the system, between two teams, between a rule and the incident that created it. Systems thinking is the habit of seeing those relationships. Encoding knowledge is how you make them visible to everyone else, including the agents that now work alongside your people.

## Frequently asked questions

### What is tribal knowledge in software engineering?

Tribal knowledge is what people know about a system that is not written down anywhere: why a rule exists, which path is safe, who owns a dependency, and what broke the last time someone changed it.

### Why is tribal knowledge a problem for AI agents?

Agents cannot ask the person who knows. They read the code and documents they are given, and if the knowledge is missing, they produce changes that look right and quietly break rules nobody wrote down.

### How do you capture tribal knowledge?

Turn it into contracts, decision records, runbooks that run as code, and clear ownership in a registry. Prefer forms that a pipeline can check, because those stay accurate as the code changes.

### Where should a team start?

With the capability that breaks most often when someone new touches it. That is where the gap between what the code says and what people know is widest.

## Related principles

- **[Source of truth data](/perspectives/systems-thinking/source-of-truth-data/).** Five things every important dataset should declare before an AI agent or analyst uses it, and how to make your source of truth data machine-readable.
- **[Humans and agents together](/perspectives/systems-thinking/humans-and-agents/).** How to divide work between people and AI agents, balance speed against risk, and give agents the context they need when many contribute to one codebase.

## Go deeper

My book *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers this exact problem: moving what a company knows out of people's heads and into contracts, one capability at a time. It is [available to pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).

For the bigger picture, start with [why systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/).
