---
title: "Source of Truth Data: What AI Agents Need to Know Before They Query"
seoTitle: "Source of Truth Data for AI Agents | Systems Thinking"
description: "Five things every important dataset should declare before an AI agent or analyst uses it, and how to make your source of truth data machine-readable."
layout: section.njk
sectionGroup: systems-thinking
breadcrumb:
  - href: /architecture-for-ai-agents/
    label: Thinking
  - href: /perspectives/systems-thinking/
    label: Systems thinking
  - label: "Source of truth data"
permalink: /perspectives/systems-thinking/source-of-truth-data/
canonical: https://enricopiovesan.com/perspectives/systems-thinking/source-of-truth-data/
ogTitle: "Source of Truth Data: What AI Agents Need to Know Before They Query"
ogDescription: "Five things every important dataset should declare before an AI agent or analyst uses it, and how to make your source of truth data machine-readable."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What is source of truth data?"
    a: "Source of truth data is the dataset an organization has agreed is authoritative for a specific fact, such as revenue or customer status. Other copies may exist, but when they disagree, the source of truth wins."
  - q: "Why do AI agents need explicit source of truth data?"
    a: "An agent asked a question will find a table that looks right and use it. If several tables hold similar numbers, it cannot tell which one the company trusts unless that is written down where it can read it."
  - q: "What is a data contract?"
    a: "A data contract is a written, checkable agreement about a dataset: its schema, meaning, owner, freshness, and usage rules. The pipeline can verify it, so it stays accurate as the data changes."
  - q: "Where should a company start?"
    a: "With the handful of numbers leadership reviews every week. Define each one, name its source of truth and owner, and record the known traps."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/). One of ten principles in the [systems thinking series](/perspectives/systems-thinking/).*

Ask an analyst at a large company where to find revenue and you will usually get a story, not an answer.

"There are three tables. Use the second one. The first is updated nightly, the second is hourly. The second one includes refunds, the first does not. The third is deprecated, but finance still uses it for one report, so do not delete it."

The analyst knows all this because someone told them, probably over coffee. An AI agent asked the same question gets no coffee and no story. It finds the table that looks right and uses it. Its answer sounds exactly as confident as the correct one.

> **In short:** Agents do not know which of your three revenue tables is the real one. For data that drives decisions, declare five things: which dataset is the source of truth, how to interpret it, how to access it, what you may and may not do with it, and which parts need extra care.

## What is source of truth data?

Source of truth data is the dataset your organization has agreed is authoritative for a specific fact. There may be copies, caches, and derived tables, but when two of them disagree, the source of truth wins. The key detail is that this is decided per fact, not per system. One system can be the authority for orders and completely wrong about customers.

## Why is this suddenly urgent?

People who work with data learn its traps slowly. They remember the quarter when the numbers did not match and why. Agents do not carry that memory from one task to the next, and they cannot lean over and ask the person who knows. They work with what is declared.

As more analysis runs through agents, every unwritten rule about data turns into a quiet error. Nothing crashes. A wrong number just shows up in a report that someone trusts and forwards.

## What should every important dataset declare?

For any data that people or agents will use to make decisions, the platform should state five things in the open.

**1. Which data is the source of truth.** When two datasets disagree, which one wins. Write it down fact by fact.

**2. How to interpret it.** What each field means in business terms. What counts as an active customer. Whether amounts include tax. Which time zone the dates are in. In my experience most data mistakes are interpretation mistakes, not technical ones.

**3. How to access it.** The supported interface, how fresh the data is, and how expensive a query is. An agent that runs a full table scan every minute is a design problem the platform should prevent.

**4. What to do and not do with it.** Allowed uses. Whether it can be joined with other data, leave a region, or be used to train a model.

**5. Which data needs extra care.** Personal, financial, health, and regulated data need stricter access and handling rules. Those rules should travel with the data, not live in a separate policy document nobody opens.

## How do you make this machine-readable?

A wiki page helps a curious person. An agent needs the same information in a form it can read and a pipeline can check. Four tools do this well together.

**Data contracts** describe schema, meaning, owner, and freshness, and fail the pipeline when a producer breaks them. **A data catalog** records ownership, sensitivity, and the source of truth for each important fact. **A semantic layer** defines business metrics once, so every query computes revenue the same way. And **access policies attached to the data** apply the same rules no matter who or what is asking.

The common thread is simple. The knowledge lives next to the data, not in someone's head.

## Where does systems thinking come in?

Data is where the hidden connections in a system become visible. A field produced by one team feeds five others. A small change in how one service records a status can move a number in a board report three steps downstream.

Seeing that chain before you change something is systems thinking in its most practical form. Before touching a dataset, ask who reads it, what they assume about it, and what will tell you if one of those assumptions breaks. Lineage tools help. The habit helps more.

## Where should you start?

Not with everything. Pick the five numbers your leadership looks at every week. For each one, write down the definition, the source of truth, the owner, and the known traps. Put it where people and agents can find it, and have the pipeline check whatever it can.

That small list will cover a surprising share of the decisions that matter, and it gives you a pattern to repeat.

## Frequently asked questions

### What is source of truth data?

Source of truth data is the dataset an organization has agreed is authoritative for a specific fact, such as revenue or customer status. Other copies may exist, but when they disagree, the source of truth wins.

### Why do AI agents need explicit source of truth data?

An agent asked a question will find a table that looks right and use it. If several tables hold similar numbers, it cannot tell which one the company trusts unless that is written down where it can read it.

### What is a data contract?

A data contract is a written, checkable agreement about a dataset: its schema, meaning, owner, freshness, and usage rules. The pipeline can verify it, so it stays accurate as the data changes.

### Where should a company start?

With the handful of numbers leadership reviews every week. Define each one, name its source of truth and owner, and record the known traps.

## Related principles

- **[Tribal knowledge to encoded knowledge](/perspectives/systems-thinking/tribal-knowledge/).** What tribal knowledge is, why a large company cannot rely on the one person who knows, why AI agents make it urgent, and how to encode it step by step.
- **[Guardrails in the path](/perspectives/systems-thinking/guardrails/).** Why asking every builder to learn the rules fails at AI scale, how to build engineering guardrails into the path, and what guardrails AI agents need.

## Go deeper

My book *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers how to make what a company knows readable by agents instead of locked in people's heads. It is [available to pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).

For the bigger picture, start with [why systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/).
