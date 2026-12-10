---
title: Universal Microservices Architecture (UMA)
seoTitle: "Universal Microservices Architecture (UMA) Explained"
description: "UMA separates what a service does from where it runs. Logic is written once as a WebAssembly capability with a contract. Origin, model, and trade-offs."
layout: section.njk
sectionGroup: standalone
breadcrumb:
  - label: UMA Framework
permalink: /uma/
canonical: https://enricopiovesan.com/uma/
ogTitle: Universal Microservices Architecture (UMA)
ogDescription: "UMA separates what a service does from where it runs. Logic is written once as a WebAssembly capability with a contract."
ogImage: og-uma.png
concept: UMA
lastUpdated: "December 2026"
---

Every team I have worked with pays the same hidden tax. The payment logic lives in the backend. A version of it lives in the browser. Another runs at the edge, and a fourth gets rewritten when the AI pipeline needs it. Nobody planned it. The architecture made assumptions about the environment before it made decisions about the problem. The copies drift, a bug gets fixed in one place and left in the others, and the system gets harder to reason about. Universal Microservices Architecture is my answer to that.

## What is Universal Microservices Architecture?

<abbr title="Universal Microservices Architecture">UMA</abbr> is a portable, contract-driven execution model for distributed systems. Each business capability is packaged as a self-describing service that declares its contract, its metadata, and its execution needs independently of any runtime. The same capability runs in the browser, at the edge, in the cloud, and in an AI pipeline, without a second copy of the logic.

My summary is "write once, run where it makes sense." Some logic belongs on the server, and UMA leaves that choice open. The capability is defined once, tested once, and versioned once. WebAssembly makes the execution portable. The contract makes the result something you can trust.

## Why do environment assumptions pile up?

Most architectures make environment assumptions early. The database layer assumes a server, the UI layer assumes a browser, and the edge gets its own rewrite. Every assumption limits where the logic can run and raises the cost of each change. AI pipelines now need the same pricing, validation, and eligibility rules that the backend already has. Teams that baked runtime assumptions in are paying for them with every new environment.

## How is UMA different from standard microservices?

Standard microservices reduce coupling between services. A service in a container is still tied to a server environment. UMA goes further and makes the capability itself runtime-agnostic. Microservices handle deployment, with one service per deployable unit. UMA handles portability, with one implementation for any environment. Both are useful, and they answer separate questions.

## When is UMA too much?

If the logic runs in one place and will stay there, a normal service or a shared library is simpler. UMA pays off when the same rule has to run in several environments and the copies have started to drift.

## Where did UMA come from?

It started with Client-Side Microservices Architecture, a 2023 paper that asked why the browser should only consume server logic when it can run logic too. The UMA white paper followed in August 2024 and asked the same question of every runtime. The Apress book came out in August 2026.

## Build with it

[Traverse](/projects/#traverse) is the open source runtime built on UMA ideas. Every capability call is checked against a contract and leaves a trace. The latest release is v{{ traverse.version }}.

- [Universal Microservices Architecture](/books/universal-microservices-architecture/), the Apress book (August 2026)
- [UMA white paper](/whitepapers/uma/), August 2024
- [CSMA white paper](/whitepapers/csma/), where the thinking started in June 2023
- [UMA-code-examples](https://github.com/enricopiovesan/UMA-code-examples), the runnable Rust and WebAssembly code for the book
- [universalmicroservices.com](https://www.universalmicroservices.com), the model and a live reference application
