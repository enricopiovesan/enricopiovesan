---
title: "About"
seoTitle: "About Enrico Piovesan | Platform Architect, Autodesk"
description: "Platform Software Architect at Autodesk. Author of Universal Microservices Architecture (Apress, 2026). Based in Golden, British Columbia."
layout: about.njk
sectionGroup: about
breadcrumb:
  - label: About
permalink: /about/
canonical: https://enricopiovesan.com/about/
ogTitle: About Enrico Piovesan
ogDescription: Platform Software Architect at Autodesk, author of Universal Microservices Architecture (Apress), and originator of the C-DAD framework.
ogImage: og-about.png
name: Enrico Piovesan
role: Platform Software Architect
employer: Autodesk
location: Golden, BC, Purcell Mountains, Canada
tagline: Platform architect. Author. Open source builder.
links:
  - label: GitHub
    url: https://github.com/enricopiovesan
  - label: LinkedIn
    url: https://linkedin.com/in/enricopiovesan
  - label: Medium
    url: https://blog.enricopiovesan.com
  - label: X
    url: https://x.com/enricopiovesan
  - label: UMA
    url: https://www.universalmicroservices.com
---

Software should work for users, not for the runtime it happens to run on.

I spent years building products for real users on hard deadlines, with good teams. The same problems kept showing up regardless of the company or the stack. Business logic rewritten for every new runtime. Systems that worked in isolation and fell apart at the boundaries. Codebases that only made sense to the people who built them, and only for as long as those people stayed.

At some point I stopped treating those as facts of life and started asking why they kept happening. The answer, most of the time, was that the architecture had been designed for the environment instead of the problem.

## What I work on

The frameworks I have developed address two structural problems that keep showing up in different forms.

[Universal Microservices Architecture (<abbr title="Universal Microservices Architecture">UMA</abbr>)](/uma/) is the answer to the portability problem. Why should the same business logic exist in five different forms across browser, backend, edge, and AI pipeline? <abbr title="Universal Microservices Architecture">UMA</abbr> separates what a capability does from where it runs. The same capability executes across any runtime (browser, edge, cloud, AI agent), packaged as a portable, contract-bound unit compiled to WebAssembly. It is the architectural model behind [the book published by Apress](/books/) and the live reference application at [universalmicroservices.com](https://www.universalmicroservices.com).

[Contract-Driven AI Development (<abbr title="Contract-Driven AI Development">C-DAD</abbr>)](/c-dad/) is the answer to the navigability problem. Why can AI agents describe what software does but not why it does it? That gap is what produces bugs nobody planned for. <abbr title="Contract-Driven AI Development">C-DAD</abbr> makes software legible to AI agents by declaring intent through machine-enforceable contracts rather than leaving it implicit in code. It is the model behind the forthcoming book [The Day After AI](/books/) and the [the-day-after-toolkit](https://github.com/enricopiovesan/the-day-after-toolkit) CLI.

Both frameworks came from real problems I could not stop thinking about. They are documented in white papers and implemented in open source code anyone can run.

## Published work

**Books**
- *[Universal Microservices Architecture](/books/universal-microservices-architecture/)*, Apress, August 2026. A [companion repository](https://github.com/enricopiovesan/UMA-code-examples) has the runnable Rust and WebAssembly code, with business logic coverage enforced in CI.
- *The Day After AI: Making Software Companies Legible to AI Agents*, Apress, listed for March 2027. You can [pre-order it on Amazon](https://www.amazon.ca/dp/B0HHYJWKWK), and the book site is [thedayafteraibook.com](https://thedayafteraibook.com).

**White papers.** Four papers published from 2023 to 2025: [<abbr title="Client-Side Microservices Architecture">CSMA</abbr>](/whitepapers/csma/), [<abbr title="Universal Microservices Architecture">UMA</abbr>](/whitepapers/uma/), [<abbr title="Event Contract Catalog Architecture">ECCA</abbr>](/whitepapers/ecca/), [<abbr title="Contract-Driven AI Development">C-DAD</abbr>](/whitepapers/c-dad/).

**Writing.** Weekly on [Medium](/writing/) since May 2025, plus the monthly [Software Architecture Radar](/radar/).

**Open source.** [UMA-code-examples](https://github.com/enricopiovesan/UMA-code-examples), [the-day-after-toolkit](https://github.com/enricopiovesan/the-day-after-toolkit), [Traverse](https://traverse-framework.com), [youaskm3](https://github.com/youaskm3/youaskm3).

## Outside work

I am a Platform Software Architect at Autodesk. [Full experience on LinkedIn](https://www.linkedin.com/in/enricopiovesan/).

I moved from Italy to Canada about ten years ago and ended up in Golden, BC, which is a small town in the Purcell Mountains with exceptional snow. I am a certified CSIA ski instructor and a ski patroller. I have two daughters who think the word monolith is scary, and I have not corrected them. I still make real carbonara. No cream.

See also: [what I am working on now](/now/), [my setup](/uses/), and [how to reach me](/contact/).

I do not believe in work life balance. I believe in seasons. This is mine to give everything.
