---
title: Architecture for AI agents
seoTitle: "Architecture for AI Agents: Paved Paths and Contracts"
description: "How to make a company legible to AI agents: replace tribal knowledge with declared contracts and build paved paths with guardrails."
layout: section.njk
sectionGroup: thinking
breadcrumb:
  - label: Architecture for AI agents
permalink: /architecture-for-ai-agents/
canonical: https://enricopiovesan.com/architecture-for-ai-agents/
ogTitle: Architecture for AI agents
ogDescription: "How to make a company legible to AI agents: replace tribal knowledge with declared contracts and build paved paths with guardrails."
concept: agents
datePublished: "2026-12-10"
lastUpdated: "December 2026"
---

An AI agent can read your whole repository in seconds. It cannot ask the engineer who wrote the payment rule what the rule is for. That gap is an architecture problem, and it is the one I work on. It is also why I think [systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/): someone has to see the whole system and write it down in a form an agent can use.

## What agents cannot see

Most companies keep their most important knowledge in places an agent never looks. A constraint lives in a Slack thread from two years ago. An exception path lives in one engineer's head. The boundary between two services lives in a diagram that stopped matching the code a long time ago.

People worked around this by asking each other. Agents proceed without asking, and the output looks right. It fails later, in a way that takes weeks to trace back.

## Why this lands on the platform team

A product team can solve this locally, and local fixes do not add up. Agents work across many systems. They need one place that says what is true, and a safe default path to follow.

That is platform work. A paved path makes the safe way the easy way. A guardrail is a rule the pipeline enforces, so it does not depend on someone remembering it. A source of truth is a contract that says what a capability does, what it needs, and what must hold afterwards.

## Replace tribal knowledge with contracts

A contract is a machine-readable declaration of a capability: its preconditions, its postconditions, its invariants, and its exception flows. A pipeline can check it, an agent can read it, and a new hire can learn from it. A wiki page can do only the last of those.

The method I use is called [Contract-Driven AI Development](/c-dad/). People write the intent and machines validate the implementation. Both stay in the loop.

## When several agents share a system

The hardest version of this problem shows up when several agents work on the same codebase, pipeline, or capability graph at once. One agent changes a behavior that another is reasoning about. A third writes code that passes the tests and breaks an invariant nobody declared. Each change looks correct on its own, and the system breaks at the boundary.

Contracts give each agent a declared boundary to work inside. An orchestration layer can then check that agents compose capabilities correctly before anything runs, and report a conflict as a contract violation instead of a production incident.

## Start with one capability

You do not need a rewrite. Pick one capability, write its contract, and put a check in CI. Then pick the next one. Each extraction leaves the rest of the codebase alone until its turn, and the value shows up after the first slice.

## Make it portable

Once a capability has a contract, it can run where it makes sense. [Universal Microservices Architecture](/uma/) describes how to package it as a WebAssembly unit that behaves the same in the browser, on a server, and inside an agent.

## What I have built on this

- [Traverse](https://traverse-framework.com) checks each capability call against its contract and records a trace. Agents reach it over MCP. The latest release is v{{ traverse.version }}.
- [the-day-after-toolkit](https://github.com/enricopiovesan/the-day-after-toolkit) audits a codebase for agent readiness and scaffolds the contracts it finds missing.
- The [Software Architecture Radar](/radar/) tracks what is changing, monthly.
- Two books go deeper: [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/).

## Questions

**What does "legible to AI agents" mean?**
The system declares what it does, why, and under what limits, in a form an agent can read without asking a person.

**What is a paved path?**
A default route through the platform that has the safe choices already made, so teams do not rebuild them.

**Is this the same as better documentation?**
Documentation describes a system. A contract is checked by the pipeline, so it stays true as the code changes.

**Where do I start?**
With the capability that breaks most often when someone new touches it.

## Read next

- [Systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/)
- [What makes software AI-native?](/perspectives/ai-native-architecture/)
- [Beyond context engineering](/perspectives/context-engineering/)
- [The C-DAD white paper](/whitepapers/c-dad/)
