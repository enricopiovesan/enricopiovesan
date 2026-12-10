---
title: Open Source Projects
seoTitle: "Open Source Projects | Traverse, youaskm3, Toolkit"
description: "Open source by Enrico Piovesan: Traverse (Rust and WASM contract runtime), the-day-after-toolkit, UMA-code-examples, youaskm3. Status and links for each."
layout: projects.njk
sectionGroup: work
breadcrumb:
  - href: /work/
    label: Work
  - label: Projects
permalink: /projects/
canonical: https://enricopiovesan.com/projects/
ogTitle: Projects
ogDescription: Open source projects built from the UMA and C-DAD frameworks, and community tools.
toc:
  - id: architecture-projects
    label: Architecture projects
  - id: traverse
    label: Traverse
  - id: the-day-after-toolkit
    label: the-day-after-toolkit
  - id: uma-code-examples
    label: UMA-code-examples
  - id: youaskm3
    label: youaskm3
  - id: community-projects
    label: Community projects
  - id: patrol-toolkit
    label: Patrol Toolkit
intro: I build what I write about. A framework that does not run in real code is only an opinion. The thinking is in the books and white papers, and the code is here for anyone to check.
projects:
  - title: Traverse
    id: traverse
    type: Runtime, open source
    stack: Rust, WebAssembly
    license: Apache 2.0
    description: "A runtime for business capabilities. Every call is checked against a JSON Schema contract before it runs, executes inside a Wasmtime sandbox, and produces a trace of the input, output, and contract version. Agents can find and call capabilities through MCP. Shipped hosts are native on Linux, macOS, and Windows, and the browser. Edge is planned. Not affiliated with Autodesk."
    url: https://traverse-framework.com
    github: https://github.com/traverse-framework/traverse
  - title: the-day-after-toolkit
    id: the-day-after-toolkit
    type: CLI, developer tooling
    stack: TypeScript
    status: in progress
    description: "A command-line tool that audits a codebase for AI agent readiness and scaffolds the contracts it finds missing. Six commands. Ships with configuration for Claude, Cursor, and Codex. It works, and it is not published on npm yet."
    github: https://github.com/enricopiovesan/the-day-after-toolkit
    url: https://thedayafteraibook.com/toolkit/
  - title: UMA-code-examples
    id: uma-code-examples
    type: Reference implementation
    stack: Rust, WebAssembly
    status: active
    description: "The runnable code for the UMA book, dual licensed MIT and Apache 2.0, with business logic coverage enforced in CI. The reference application at universalmicroservices.com runs the same code."
    github: https://github.com/enricopiovesan/UMA-code-examples
  - title: youaskm3
    id: youaskm3
    type: Personal knowledge layer
    stack: Rust, WebAssembly, Web Components
    status: in progress
    description: "A personal knowledge layer that makes what you have read, written, and built queryable as a graph. It runs on GitHub Pages with no server and no database. The repository is still being built milestone by milestone."
    github: https://github.com/youaskm3/youaskm3
community:
  - title: Patrol Toolkit
    id: patrol-toolkit
    type: Community tool
    stack: ""
    status: in progress
    description: A side project for the ski patrol community. It is not about architecture. It is something useful for the people who do the work on the mountain.
    github: https://github.com/enricopiovesan/Patrol-Toolkit
---
