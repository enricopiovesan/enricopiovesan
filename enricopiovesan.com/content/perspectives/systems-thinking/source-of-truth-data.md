---
title: "Source of Truth Data: What People and Agents Need to Know Before They Query"
seoTitle: "Source of Truth Data for AI Agents | Systems Thinking"
description: "Five things every dataset should declare before an AI agent or analyst uses it, and how to make source of truth data explicit and machine-readable."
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
ogTitle: "Source of Truth Data: What People and Agents Need to Know Before They Query"
ogDescription: "Five things every dataset should declare before an AI agent or analyst uses it, and how to make source of truth data explicit and machine-readable."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What is source of truth data?"
    a: "It is the dataset an organization has agreed is authoritative for a given fact, such as revenue, customer status, or inventory. Other copies may exist, but disagreements are resolved in favor of the source of truth."
  - q: "Why do AI agents need explicit source of truth data?"
    a: "An agent asked a question will find a table that looks right and use it. If several tables hold similar numbers, the agent has no way to know which one the organization trusts unless that is declared somewhere it can read."
  - q: "What is a data contract?"
    a: "A data contract is a written, checkable agreement about a dataset: its schema, its meaning, its owner, its freshness, and the rules for using it. It turns tribal knowledge about data into something a pipeline can verify."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/) (Apress). Part of [Systems thinking in the AI era](/perspectives/systems-thinking/).*

Ask an analyst in a large company where to find revenue, and you will often get a story instead of an answer. There are three tables. One is updated nightly and one is updated hourly. One includes refunds and one does not. The third is deprecated, but some dashboards still use it. The analyst knows this because they asked someone, who asked someone else.

An AI agent asked the same question does not get the story. It finds a table that looks right and uses it. The answer it produces looks just as confident as the right one.

## Why does this matter more with agents?

People who work with data learn its traps over time. They remember which numbers did not match last quarter and why. Agents do not carry that memory between tasks, and they cannot ask the colleague who knows. They work with what is declared.

As more analysis and more decisions run through agents, every undeclared rule about data becomes a source of quiet error. The error does not crash anything. It shows up as a number in a report that someone trusts.

## What should every important dataset declare?

For data that people and agents will use to make decisions, the platform should state five things explicitly.

**Which data is the source of truth.** When two datasets disagree, which one wins. This needs to be written down per fact, not per system, because one system can be authoritative for orders and wrong about customers.

**How to interpret it.** What each field means, in business terms. What counts as an active customer. Whether amounts include tax. Which time zone the dates use. Most data errors I have seen were interpretation errors, not technical ones.

**How to access it.** The supported interface, the expected freshness, and the cost of a query. An agent that runs an expensive scan every minute is a design problem the platform should prevent.

**What to do and not do with it.** The permitted uses. Whether it can be joined with other data. Whether it can leave a given region. Whether it can be used to train a model.

**Which data needs extra care.** Personal data, financial data, health data, and anything regulated. These need stricter access, logging, and handling rules, and those rules should travel with the data.

## How do you make this machine-readable?

Documentation helps people. Agents need the same information in a form they can read and a pipeline can check. A few tools do this well:

- **Data contracts** that state schema, meaning, owner, and freshness, and fail the pipeline when a producer breaks them.
- **A catalog** that records ownership, sensitivity, and the source of truth for each important fact.
- **A semantic layer** that defines business metrics once, so every query computes revenue the same way.
- **Access policies** attached to the data itself, so the rules apply no matter who or what is asking.

The common idea is that the knowledge lives next to the data, not in someone's head.

## How is this a systems thinking problem?

Data is where the connections in a system are most visible. A field produced by one team is consumed by five others. A change in how one service records a status can change a number in a board report three steps away.

Seeing that chain is systems thinking. Before changing a dataset, ask who reads it, what they assume about it, and what will tell you that one of those assumptions broke. Lineage tools help, but the habit matters more than the tool.

## Where do you start?

Pick the five numbers your leadership looks at every week. For each one, write down the source of truth, the definition, the owner, and the known traps. Put that where people and agents can find it, and make the pipeline check what it can. That small set covers a large share of the decisions that matter.

## Frequently asked questions

### What is source of truth data?

It is the dataset an organization has agreed is authoritative for a given fact, such as revenue, customer status, or inventory. Other copies may exist, but disagreements are resolved in favor of the source of truth.

### Why do AI agents need explicit source of truth data?

An agent asked a question will find a table that looks right and use it. If several tables hold similar numbers, the agent has no way to know which one the organization trusts unless that is declared somewhere it can read.

### What is a data contract?

A data contract is a written, checkable agreement about a dataset: its schema, its meaning, its owner, its freshness, and the rules for using it. It turns tribal knowledge about data into something a pipeline can verify.

## Go deeper

- [Systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/), the essay that ties the ten principles together
- *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers how to make what a company knows readable by agents instead of locked in people's heads. [Pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).
- [From tribal knowledge to encoded knowledge](/perspectives/systems-thinking/tribal-knowledge/), on writing down what only a few people know
