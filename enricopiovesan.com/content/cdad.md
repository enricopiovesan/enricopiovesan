---
title: Contract-Driven AI Development (C-DAD)
seoTitle: "Contract-Driven AI Development (C-DAD) Explained"
description: "C-DAD is a way to make a codebase legible to AI agents by declaring intent in contracts. How a contract differs from a spec, and the white paper behind it."
layout: section.njk
sectionGroup: standalone
breadcrumb:
  - label: C-DAD Framework
permalink: /c-dad/
canonical: https://enricopiovesan.com/c-dad/
ogTitle: Contract-Driven AI Development (C-DAD)
ogDescription: "C-DAD makes a codebase legible to AI agents by declaring intent in contracts a pipeline can enforce."
ogImage: og-cdad.png
concept: C-DAD
lastUpdated: "December 2026"
---

AI coding tools can describe what software does. They have no way to know why it does it. The constraint that exists because of a regulatory audit three years ago. The non-goal that was obvious in the room and invisible in the repo. The exception path that one engineer carries in their head. When an agent meets that code, it guesses, and sometimes it guesses right. Contract-Driven AI Development addresses the gap: a codebase that has code and no contracts.

## What is Contract-Driven AI Development?

A specification describes what a system does. A contract describes why it can be trusted. <abbr title="Contract-Driven AI Development">C-DAD</abbr> is a framework for building AI-native systems where contracts define how humans, machines, and runtimes work together.

Every capability declares its preconditions, postconditions, invariants, and exception flows in a machine-readable form that the pipeline can enforce. Because the structure carries the intent, automated reasoning becomes possible. Humans write the intent. Machines check the implementation. That split is what I call hybrid governance.

## The three principles

**Declare intent explicitly.** Every capability states its preconditions, postconditions, invariants, and exception flows in a machine-readable form that the pipeline can read and enforce.

**Let machines validate.** Contracts make automated reasoning possible, such as static analysis, test generation, and agent navigation, without a person interpreting every step.

**Keep humans in the authoring seat.** People write the intent and machines validate the implementation. Both stay in the loop.

## What is the difference between a spec and a contract?

A spec tells an agent what a function does. A contract tells an agent what the function is responsible for and under what conditions it can be trusted. That difference decides what an agent can safely do in your codebase. With contracts, an agent can navigate, validate, and compose capabilities without breaking invariants. With specs alone, it can read and describe them.

If your team already writes OpenAPI specs, ADRs, or structured documentation, you are closer than you think. The remaining step is making those artifacts machine-enforceable, so a pipeline can check them.

## Why can an AI agent not navigate code without contracts?

An agent can read a repository in seconds. It cannot read a Slack thread that no one saved, or the memory of an engineer who left. The constraint shows up in the code as a conditional, and the reason for it (a regulatory requirement, a domain invariant, a safety boundary) is nowhere in the repository. What the system does not declare, the agent has to infer, and it produces plausible output that can be wrong for weeks before anyone notices.

## Where did C-DAD come from?

I have worked on the idea since 2023. The white paper was published in November 2025, and the idea now drives my second book, The Day After AI, and the [the-day-after-toolkit](https://github.com/enricopiovesan/the-day-after-toolkit).

## Where it is used

- [the-day-after-toolkit](https://github.com/enricopiovesan/the-day-after-toolkit) audits a codebase for agent readiness and scaffolds the contracts it finds missing.
- [Traverse](https://traverse-framework.com) checks every capability call against a JSON Schema contract before it runs and records a trace. The latest release is v{{ traverse.version }}, open source under Apache 2.0.
- The [knowledge graph](/knowledge-graph/) behind the [Software Architecture Radar](/radar/) maps how these ideas connect across the books, papers, and articles.

## Read more

- [C-DAD white paper](/whitepapers/c-dad/), November 2025
- [What makes software AI-native?](/perspectives/ai-native-architecture/)
- [Beyond context engineering](/perspectives/context-engineering/)
- [The Day After AI](/books/), Apress, listed for March 2027. [Pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK). The book site is [thedayafteraibook.com](https://thedayafteraibook.com).
