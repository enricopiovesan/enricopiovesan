---
title: Enrico Piovesan
description: "Platform Software Architect at Autodesk. Systems thinking is the skill that matters most in the AI era. Author of Universal Microservices Architecture."
layout: home.njk
permalink: /
canonical: https://enricopiovesan.com/
ogTitle: "Enrico Piovesan | Platform Architect and Author"
ogDescription: "Systems thinking is the most important skill in the AI era. Platform Software Architect at Autodesk and author of Universal Microservices Architecture."
ogImage: og-default.png
tagline: "Systems thinking is the most important skill in the AI era."
intro: "AI agents can write code faster than any team. On their own they cannot see how the parts of a system fit together: where the boundaries sit, what each part promises the others, and what breaks when one of them changes. That view is the job now. I am a Platform Software Architect at Autodesk, and I design the platforms and contracts that let people and AI agents build in the same codebase."
work:
  - label: Systems thinking
    href: /perspectives/systems-thinking/
    desc: Why seeing the whole system is the skill that matters most once AI writes the code. Start here.
  - label: Architecture for AI agents
    href: /architecture-for-ai-agents/
    desc: How to make a company legible to AI agents, with contracts, paved paths, and guardrails.
  - label: Books
    href: /books/
    desc: Two books. One on making software run anywhere without rewriting it. One on making software navigable by AI agents without throwing it away.
  - label: White Papers
    href: /whitepapers/
    desc: Four research papers from 2023 to 2025. Each one started as a problem I could not stop thinking about.
  - label: Projects
    href: /projects/
    desc: Open source built from the same frameworks, with public release history and tests enforced in CI.
  - label: Writing
    href: /writing/
    desc: Weekly posts on Medium since May 2025. Posts become papers. Papers become books.
  - label: Speaking
    href: /speaking/
    desc: Four talk topics drawn from published books, white papers, and shipped tooling.
frameworks:
  - name: Universal Microservices Architecture
    abbr: UMA
    abbr_title: Universal Microservices Architecture
    href: /uma/
    desc: A portable, contract-driven execution model for distributed systems. Business logic defined once, deployed anywhere. Write once, run where it makes sense.
  - name: Contract-Driven AI Development
    abbr: C-DAD
    abbr_title: Contract-Driven AI Development
    href: /c-dad/
    desc: A framework for AI-native systems. Contracts declare what software does and why it can be trusted, so AI agents can work in it without guessing.
opensource:
  - name: Traverse
    stack: Rust / WASM
    href: https://traverse-framework.com
    desc: A Rust and WebAssembly runtime. Every capability call is checked against a contract, runs in a sandbox, and leaves a trace. Agents reach it through MCP. Apache 2.0.
  - name: youaskm3
    stack: Rust / WASM / PWA
    href: https://github.com/youaskm3/youaskm3
    desc: A personal knowledge layer built on UMA foundations, in Rust and WebAssembly. It runs on GitHub Pages with no server and no database.
---
