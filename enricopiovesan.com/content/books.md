---
title: Software Architecture Books by Enrico Piovesan
seoTitle: "Books by Enrico Piovesan | UMA and The Day After AI"
description: "Two Apress books: Universal Microservices Architecture (2026) and The Day After AI, on making software companies legible to AI agents. Details and links."
layout: books.njk
toc:
  - id: universal-microservices-architecture
    label: Universal Microservices Architecture
  - id: the-day-after
    label: The Day After AI
sectionGroup: work
breadcrumb:
  - href: /work/
    label: Work
  - label: Books
permalink: /books/
canonical: https://enricopiovesan.com/books/
ogTitle: Books
ogDescription: Two books on software architecture and AI-native systems. One published, one forthcoming.
ogImage: og-books.png
intro: "Two books from the same observation: the same problem keeps showing up in different companies, on different stacks, with different teams."
books:
  - title: "Universal Microservices Architecture: Device-Independent Modeling for Distributed Systems Using WebAssembly"
    status: published
    published: Apress, August 2026
    page: /books/universal-microservices-architecture/
    cover: /src/assets/img/cover.png
    url: https://link.springer.com/book/10.1007/979-8-8688-2794-5
    buy:
      - label: Apress
        url: https://link.springer.com/book/10.1007/979-8-8688-2794-5
      - label: Amazon
        url: https://www.amazon.com/dp/B0GTTTTQH4
      - label: O'Reilly
        url: https://www.oreilly.com/library/view/universal-microservices-architecture/9798868827945/
    website: https://www.universalmicroservices.com/
    companion_repo: https://github.com/enricopiovesan/UMA-code-examples
    companion_live: https://www.universalmicroservices.com/reference-application/
    audience: Software architects, senior engineers, and technical leads who design distributed systems.
    description:
      - The same business rule, such as a pricing formula or an eligibility check, ends up implemented separately for the browser, the backend, the edge, and the AI pipeline. Nobody plans it. The architecture made assumptions about the environment before it made decisions about the behavior, and over time the copies drift.
      - The book describes a portable, contract-driven way to build services. Each business capability is packaged as a self-describing unit that runs the same way in every environment, with WebAssembly as the execution boundary. The book also says when UMA is too much, and when a shared library is the better answer.
      - A companion repository has the runnable Rust and WebAssembly code, with business logic coverage enforced in CI. A live reference application is at universalmicroservices.com.
  - title: "The Day After AI: Making Software Companies Legible to AI Agents"
    status: forthcoming
    published: Apress, listed for March 12, 2027
    cover: /src/assets/img/cover-day-after.svg
    buy:
      - label: Pre-order on Amazon
        url: https://www.amazon.ca/dp/B0HHYJWKWK
    website: https://thedayafteraibook.com
    companion_repo: https://github.com/enricopiovesan/the-day-after-toolkit
    whitepaper: /whitepapers/c-dad/
    audience: Engineering leaders, CTOs, staff architects, and senior developers who are adding AI agents to their teams and want to know what to change first.
    description:
      - Most software organizations are adding AI agents to codebases that were written for the people who wrote them. The constraints live in Slack threads from two years ago. The intent lives in the memory of engineers who may leave. The agent cannot ask them. It produces output that looks right and is wrong in ways that take weeks to find.
      - The book is a guide to moving that knowledge into contracts, one capability at a time, without a rewrite.
---
