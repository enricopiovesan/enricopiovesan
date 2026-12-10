---
title: Speaking
seoTitle: "Speaking | Enrico Piovesan"
description: "Talk topics on systems thinking in the AI era, portable systems, and contract-driven AI development. Speaker bios and how to invite me."
layout: speaking.njk
sectionGroup: standalone
breadcrumb:
  - label: Speaking
permalink: /speaking/
canonical: https://enricopiovesan.com/speaking/
ogTitle: Speaking
ogDescription: Talk topics on architecture, WebAssembly, and AI agents, drawn from published books and shipped tooling.
intro: I talk about systems thinking in the AI era, portable systems, contract-driven AI development, and what it takes to restructure software for AI agents. Each talk comes from a book, a white paper, or code I have shipped. These are talk topics. Accepted talks will be listed on the CFP log as they happen.
talks:
  - title: "Systems Thinking Is the Most Important Skill in the AI Era"
    track: Keynote, engineering leadership, and architecture tracks
    description:
      - AI agents can write code faster than any team. They optimize the part of the system they can see, and across hundreds of changes a week those local wins add up to drift. A boundary gets crossed because it was the shortest path. An invariant nobody wrote down stops holding.
      - This talk argues that seeing the whole system is now the scarce skill. It covers what systems thinking looks like in a codebase, how contracts and deliberate boundaries make the system visible to people and agents, and the habits that build the skill on a team.
    based_on: The systems thinking essay, the UMA book, and the C-DAD white paper
    based_on_url: /perspectives/systems-thinking/
  - title: Write Once, Run Where It Makes Sense
    track: Architecture and platform engineering tracks
    description:
      - The same business rule ends up in the backend, the browser, the edge, and the AI pipeline. Nobody planned it. The architecture made assumptions about the environment before it made decisions about the problem, and the copies drift.
      - This talk shows how to separate the logic from where it runs, using Universal Microservices Architecture and WebAssembly, so one implementation can run in each place it is needed. It also covers when UMA is too much, and a shared library is the better answer.
    based_on: The UMA book (Apress, 2026) and the reference implementation
    based_on_url: /books/
  - title: "Contract-Driven AI Development"
    track: AI engineering and developer tooling tracks
    description:
      - AI coding tools describe what software does. They cannot tell why it does it. The constraint from a regulatory audit three years ago, the non-goal that was obvious in the room, the exception path one engineer carries in their head. When an agent meets that code, it guesses.
      - I introduce C-DAD, where a specification describes what a system does and a contract describes why it can be trusted. Verifiable contracts, automated reasoning, and hybrid governance change what a team can safely hand to an agent.
    based_on: The C-DAD white paper and the-day-after-toolkit
    based_on_url: /whitepapers/c-dad/
  - title: "The Day After AI: Making Software Companies Legible to AI Agents"
    track: Engineering leadership and CTO tracks
    description:
      - Tribal knowledge is what stops agents from working safely in a real codebase. The intent lives in people's heads. The constraints live in Slack threads from two years ago. When an agent works in that environment it fails quietly, with plausible output that is wrong in ways that take weeks to find.
      - This talk covers how to move that knowledge into contracts, role by role and capability by capability, without a rewrite. What the architect declares, what the developer owns, and what the PM asks in discovery that a story format was never designed to hold.
    based_on: The Day After AI (Apress, listed for March 2027) and the C-DAD white paper
    based_on_url: https://thedayafteraibook.com
  - title: "Building a Contract-Driven WASM Runtime: Lessons from Traverse"
    track: WebAssembly and runtime tracks
    description:
      - Every Traverse call is validated against a JSON Schema contract, runs in a Wasmtime sandbox, and leaves a trace. The contract is the runtime boundary.
      - I cover what building that took, how the registry lets agents find capabilities over MCP, why business capabilities are the unit instead of code modules, and where the approach breaks down.
    based_on: Traverse, the open source runtime
    based_on_url: /projects/#traverse
bio_short: Enrico Piovesan is a Platform Software Architect at Autodesk. He wrote Universal Microservices Architecture (Apress, 2026) and The Day After AI (Apress, forthcoming 2027), and he maintains the open source runtime Traverse. He lives in Golden, British Columbia.
bio:
  - Enrico Piovesan is a Platform Software Architect at Autodesk. He developed Universal Microservices Architecture, for portable business logic, and Contract-Driven AI Development, for making software legible to AI agents.
  - He wrote Universal Microservices Architecture (Apress, 2026) and The Day After AI (Apress, listed for 2027), and he maintains the open source runtime Traverse. He has published four white papers since 2023, writes on architecture and AI agents every week on Medium, and puts out a monthly Software Architecture Radar. He lives in Golden, British Columbia.
availability: I am sending proposals for architecture, WebAssembly, and AI engineering tracks. My Sessionize profile lists the talks and the formats I can give.
toc:
  - id: systems-thinking
    label: Systems Thinking in the AI Era
  - id: write-once-run-where-it-makes-sense
    label: Write Once, Run Where It Makes Sense
  - id: contract-driven-ai-development
    label: Contract-Driven AI Development
  - id: the-day-after
    label: The Day After AI
  - id: lessons-from-traverse
    label: Lessons from Traverse
  - id: bio
    label: Speaker bios
  - id: contact
    label: Book a talk
contact_url: https://linkedin.com/in/enricopiovesan
sessionize_url: https://sessionize.com/enricopiovesan
---
