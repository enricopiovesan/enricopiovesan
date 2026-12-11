---
title: "Guardrails for AI Agents and People: Make the Right Thing the Default"
seoTitle: "Engineering Guardrails for AI Agents | Systems Thinking"
description: "Why asking every builder to learn the rules fails at AI scale, how to build engineering guardrails into the path, and what guardrails AI agents need."
layout: section.njk
sectionGroup: systems-thinking
breadcrumb:
  - href: /architecture-for-ai-agents/
    label: Thinking
  - href: /perspectives/systems-thinking/
    label: Systems thinking
  - label: "Guardrails in the path"
permalink: /perspectives/systems-thinking/guardrails/
canonical: https://enricopiovesan.com/perspectives/systems-thinking/guardrails/
ogTitle: "Guardrails for AI Agents and People: Make the Right Thing the Default"
ogDescription: "Why asking every builder to learn the rules fails at AI scale, how to build engineering guardrails into the path, and what guardrails AI agents need."
datePublished: "2026-12-11"
lastUpdated: "December 2026"
faq:
  - q: "What are engineering guardrails?"
    a: "Engineering guardrails are constraints built into the tools and paths people use, so the safe choice happens by default. Examples include service templates with access control already wired in, short-lived credentials, and policy checks in the pipeline."
  - q: "What is the difference between a guardrail and a gate?"
    a: "A gate stops work at the end and asks for approval. A guardrail shapes the route so most problems never happen. Gates catch mistakes late, while guardrails prevent many of them."
  - q: "What guardrails do AI agents need?"
    a: "Agents need their own scoped identity, contained execution, rules written in machine-readable form, and automated checks on what they produce, because they generate more changes than people can review closely."
  - q: "Do guardrails slow teams down?"
    a: "Poorly designed ones do. Good guardrails give feedback early, explain how to fix the problem, and offer a quick way to ask for an exception."
---

*By [Enrico Piovesan](/about/), author of [Universal Microservices Architecture](/books/universal-microservices-architecture/) and [The Day After AI](/books/). One of ten principles in the [systems thinking series](/perspectives/systems-thinking/).*

A product manager builds an internal tool over a weekend with an AI assistant. It works. People start using it. Then someone notices that it reads customer data with the product manager's personal credentials, stores it in a spreadsheet, and has no logging at all.

Nobody did anything malicious. The product manager simply did not know the rules, because nobody had ever needed them to.

This is the new normal. AI lets people do work they were never trained for, and it lets engineers wander into parts of the stack they never touched. That is a good thing. It also means the old way of keeping software safe, by teaching everyone the rules and checking their work, no longer holds up.

> **In short:** When more people and agents build more kinds of software, you cannot expect each one to discover the rules. Build the rules into the templates, credentials, and pipelines they already use, so the safe choice happens by default and the risky one takes deliberate effort.

## What are engineering guardrails?

Engineering guardrails are rules built into the tools and paths people already use, so that doing the right thing requires no extra effort. A new service that starts with authentication wired in has a guardrail. A credential that expires after an hour has a guardrail. A pipeline that blocks a known-bad package has a guardrail. The person building does not need to remember the rule, because the path already follows it.

## Why does "just learn the rules" stop working?

For years, the answer was documentation plus review. Write down the standards, train people, and catch mistakes before release.

That works when a small number of trained people build inside their own area. It falls apart when anyone can build anything. Each builder would need to find out what good looks like, where the limits are, and which rules apply to the system in front of them. Most will not, because they do not know what they do not know. Agents will not either, unless the rules live somewhere they can read.

Review does not scale either. Double the number of changes and reviewers start to skim. They have to.

## What does a guardrail look like in practice?

The idea is to move each rule out of a document and into the route people take:

- **Service templates** that start with access control, logging, and secret handling already in place.
- **Short-lived, scoped credentials** for people and agents, so access expires instead of piling up.
- **Policy as code** in the pipeline, with failure messages that say exactly what to fix.
- **Dependency rules** that stop known-bad packages before install.
- **Contracts** that state what a capability must and must not do, checked on every change. This is the core of [Contract-Driven AI Development](/c-dad/).
- **Design tokens and components** that make the approved look the easiest one to use.

In every case, the right thing is free and the wrong thing takes deliberate effort.

## Guardrails or gates?

A gate is a checkpoint at the end: a security review, an approval, a sign-off. Gates catch problems late, when they are expensive to fix, and they pile all the burden onto a few reviewers.

A guardrail changes the route so most problems never happen. You will always need a few gates for the highest-risk changes. But a system that depends mostly on gates slows down as volume grows. A system that depends mostly on guardrails does not.

## Are guardrails about speed?

Not really, and I think it helps to keep the two ideas apart. A paved path is about speed. The guardrails built into it are about risk. They work together, but they answer different questions.

Speed asks how fast a team can deliver. Guardrails ask what the worst outcome looks like if something goes wrong, and how to make it smaller. When a guardrail costs a team some time, judge it by the risk it removes, not by the hours it adds.

## What guardrails do AI agents need?

Everything people need, plus a few things that matter more for agents.

An agent should have **its own identity**, separate from the person who started it, with access limited to the task in front of it. It should run in **contained execution**, so a mistake cannot reach systems outside its job. The rules it must follow should be **machine-readable**, because a rule in a wiki page is invisible to an agent. And its output needs **automated checks**, because agents produce far more changes than anyone can review line by line.

The [Software Architecture Radar](/radar/) has tracked agent identity and permissions as a recurring theme since July 2026, mostly because companies kept learning this the hard way.

## How do you stop guardrails from becoming friction?

A guardrail that blocks work without explaining itself will be bypassed within a week. Three things prevent that.

Run the check early, not after a twenty-minute build. Make the failure message say what is wrong and how to fix it, in plain words. And give teams a fast, clear way to ask for an exception when they have a good reason.

Get those right and most people stop noticing the guardrails at all. They just find that the easy way and the safe way are the same way.

## Frequently asked questions

### What are engineering guardrails?

Engineering guardrails are constraints built into the tools and paths people use, so the safe choice happens by default. Examples include service templates with access control already wired in, short-lived credentials, and policy checks in the pipeline.

### What is the difference between a guardrail and a gate?

A gate stops work at the end and asks for approval. A guardrail shapes the route so most problems never happen. Gates catch mistakes late, while guardrails prevent many of them.

### What guardrails do AI agents need?

Agents need their own scoped identity, contained execution, rules written in machine-readable form, and automated checks on what they produce, because they generate more changes than people can review closely.

### Do guardrails slow teams down?

Poorly designed ones do. Good guardrails give feedback early, explain how to fix the problem, and offer a quick way to ask for an exception.

## Related principles

- **[Paved paths over local stacks](/perspectives/systems-thinking/paved-paths/).** What a paved path is in platform engineering, why team-by-team tech stacks stop working once AI agents cross systems, and how to build one teams want.
- **[Humans and agents together](/perspectives/systems-thinking/humans-and-agents/).** How to divide work between people and AI agents, balance speed against risk, and give agents the context they need when many contribute to one codebase.

## Go deeper

My book *[The Day After AI: Making Software Companies Legible to AI Agents](/books/)* (Apress, listed for March 12, 2027) covers how contracts turn the rules of a system into checks that people and agents meet by default. It is [available to pre-order on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK).

For the bigger picture, start with [why systems thinking is the most important skill in the AI era](/perspectives/systems-thinking/).
