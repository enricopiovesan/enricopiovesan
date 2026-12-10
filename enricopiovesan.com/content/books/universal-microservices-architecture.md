---
title: Universal Microservices Architecture
seoTitle: "Universal Microservices Architecture (Apress) | Piovesan"
description: "Universal Microservices Architecture by Enrico Piovesan (Apress, Aug 2026). Portable business logic with WebAssembly and contracts. Buy links, code, FAQ."
layout: section.njk
sectionGroup: work
breadcrumb:
  - href: /work/
    label: Work
  - href: /books/
    label: Books
  - label: Universal Microservices Architecture
permalink: /books/universal-microservices-architecture/
canonical: https://enricopiovesan.com/books/universal-microservices-architecture/
ogTitle: Universal Microservices Architecture (Apress, 2026)
ogDescription: "Device-Independent Modeling for Distributed Systems Using WebAssembly. Write a business capability once, with a contract, and run it where it makes sense."
ogImage: og-books.png
concept: uma-book
---

<picture>
  <source srcset="/src/assets/img/cover.webp" type="image/webp">
  <img src="/src/assets/img/cover.png" alt="Universal Microservices Architecture book cover" width="160" loading="eager" style="float:right;margin:0 0 1rem 1.5rem;max-width:40%;height:auto;">
</picture>

**Device-Independent Modeling for Distributed Systems Using WebAssembly**

By Enrico Piovesan. Apress, August 2026.

[Buy from Apress](https://link.springer.com/book/10.1007/979-8-8688-2794-5) · [Amazon](https://www.amazon.com/dp/B0GTTTTQH4) · [O'Reilly](https://www.oreilly.com/library/view/universal-microservices-architecture/9798868827945/)

## What the book is about

Every team I have worked with pays the same hidden tax. The payment logic lives in the backend. A version of it lives in the browser. Another runs at the edge, and a fourth gets rewritten when the AI pipeline needs it. The copies drift. A bug gets fixed in one and not the others.

This book describes Universal Microservices Architecture (<abbr title="Universal Microservices Architecture">UMA</abbr>), a way to package each business capability as a self-describing unit with a contract, so it runs the same way in the browser, at the edge, in the cloud, and inside an AI pipeline. WebAssembly is the boundary that makes the execution portable. The contract makes it trustworthy.

## Who it is for

Software architects, senior engineers, and technical leads who design distributed systems and are tired of duplicated logic.

## Code that goes with it

The companion repository, [UMA-code-examples](https://github.com/enricopiovesan/UMA-code-examples), has the runnable Rust and WebAssembly code for the book, dual licensed MIT and Apache 2.0. Business logic coverage is enforced in CI. The [reference application](https://www.universalmicroservices.com) runs the same code the book describes.

## Questions

**Is this only a WebAssembly book?**
WebAssembly is the tool. The subject is how to keep behavior coherent when the same logic has to run in several places.

**Do I need to know Rust?**
No. The examples are written in Rust, and the ideas apply to any language and stack.

**Does it say when not to use UMA?**
Yes. It covers cases where a simpler service boundary or a shared library is the better choice.

**How is UMA different from standard microservices?**
Standard microservices reduce coupling between services. They leave the coupling between a service and its runtime in place. UMA makes the capability itself independent of the runtime. [How the two differ](/uma/)

**Where is the white paper?**
[The 2024 UMA white paper](/whitepapers/uma/) is free, and the book builds on it.

**Who is the author?**
I am a Platform Software Architect at Autodesk and the originator of UMA. [More about me](/about/)
