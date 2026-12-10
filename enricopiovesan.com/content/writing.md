---
title: Software Architecture Writing on Medium
seoTitle: "Writing | Software Architecture on Medium"
description: "Two weekly Medium series on software architecture and AI agents, plus a monthly Radar. Start here for the best posts, then follow the series."
layout: writing.njk
sectionGroup: standalone
breadcrumb:
  - label: Writing
permalink: /writing/
canonical: https://enricopiovesan.com/writing/
ogTitle: Writing
ogDescription: Two weekly Medium series on software architecture and AI agents, plus a monthly Software Architecture Radar.
intro:
  - I started writing to think. A post is usually me working out whether an idea holds up on the page. Some do not, and I learn that. Some do, and they become a white paper. Some of the white papers became books.
  - I have written weekly on Medium since May 2025. Writing makes the thinking visible, and building it keeps the thinking honest.
start_here:
  - title: "Why \"this code looks wrong\" is the most dangerous sentence in software"
    url: https://medium.com/software-architecture-in-the-age-of-ai/why-this-code-looks-wrong-is-the-most-dangerous-sentence-in-software-988f700bed10
    topic: System legibility, AI agents
  - title: Your health check is lying to you
    url: https://medium.com/the-rise-of-device-independent-architecture/your-health-check-is-lying-to-you-8367821e6c87
    topic: Runtime contracts
  - title: Your events arrived. But in what order?
    url: https://medium.com/the-rise-of-device-independent-architecture/your-events-arrived-but-in-what-order-f5d1c6ff489a
    topic: Runtime determinism
  - title: The architecture review that actually works happens before the sprint starts
    url: https://medium.com/software-architecture-in-the-age-of-ai/the-architecture-review-that-actually-works-happens-before-the-sprint-starts-11e0ecaae4b9
    topic: Architecture review
  - title: "The Book Is Out: What's Inside and Why It Exists"
    url: https://medium.com/the-rise-of-device-independent-architecture/the-book-is-out-whats-inside-and-why-it-exists-3ecdcc813291
    topic: UMA
series:
  - name: Mastering Software Architecture for the AI Era
    cadence: Wednesdays
    url: https://medium.com/software-architecture-in-the-age-of-ai
    description: This is where the C-DAD thinking lives. Posts about contract-driven development, AI-native architecture, what it actually takes to make software organizations ready for agentic systems, and the patterns that keep showing up when that goes wrong. The writing here tends to be more conceptual. It is me trying to figure out what the next version of software architecture looks like when AI agents are a real part of the system.
    recent:
      - title: "The Bugs You Never See Coming"
        url: https://medium.com/software-architecture-in-the-age-of-ai/the-bugs-you-never-see-coming-93ad57ed8c46
      - title: "Read on Medium →"
        url: https://medium.com/software-architecture-in-the-age-of-ai
  - name: The Rise of Device-Independent Architecture
    cadence: Fridays
    url: https://medium.com/the-rise-of-device-independent-architecture
    description: This is where the UMA thinking lives. Posts about WebAssembly, portable systems, device-independent architecture, and what it means to design software that runs where it makes sense instead of where the stack happens to put it. The writing here tends to be more technical. It is me working through the ideas that ended up in the book and the companion repository.
    recent:
      - title: "The 40ms Your System Can't Explain"
        url: https://medium.com/the-rise-of-device-independent-architecture/the-40ms-your-system-cant-explain-3d5bb80298a8
      - title: "Why Agents Make Bad Decisions in Distributed Systems"
        url: https://medium.com/the-rise-of-device-independent-architecture/why-agents-make-bad-decisions-in-distributed-systems-0bc1e11e1604
      - title: "Read on Medium →"
        url: https://medium.com/the-rise-of-device-independent-architecture
toc:
  - id: start-here
    label: Start here
  - id: mastering-software-architecture
    label: Software Architecture for AI Era
  - id: device-independent-architecture
    label: Device-Independent Architecture
profile_url: https://medium.com/@enricopiovesan
note: The follower counts on these publications are small. The ideas are not. If something resonates, the best thing you can do is read it and share it with someone who would find it useful.
---

## What the writing covers

The two series cover the same underlying problem from different angles. One is more conceptual, covering the organizational and architectural shifts required when AI agents become part of software teams. The other is more technical, covering the execution model, the tooling, and the concrete decisions that make software portable and agent-navigable.

**Mastering Software Architecture for the AI Era** covers contract-driven development, AI-native architecture, agentic systems design, and what software organizations need to change structurally when AI agents move from tools to participants. Topics include: how to design software that AI agents can reason about (not just execute), why context engineering alone is insufficient, what makes a codebase agent-ready versus agent-adjacent, and how governance changes when humans and machines share authorship of software decisions. This is the C-DAD thinking developed in writing before it became a white paper or a book.

**The Rise of Device-Independent Architecture** covers WebAssembly, portable runtime design, Universal Microservices Architecture, and what it means to separate business logic from execution environment at the architectural level. Topics include: how to structure a universal microservice, what the contract-runtime interface looks like in practice, how WASM changes the deployment model for distributed systems, and why portability needs to be an architectural first-class property rather than a build-time configuration. This is the <abbr title="Universal Microservices Architecture">UMA</abbr> thinking, from the early pattern recognition through to the design decisions that ended up in the book.

Posts appear weekly. The series that precedes papers and books is usually the one where ideas are still being stress-tested. If a post changes your thinking, the white paper behind it has the formal model.
