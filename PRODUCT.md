# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

The user selected a three-application monorepo:

- `web/`: Node.js, Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, and lucide-react.
- `agent-service/`: Python, FastAPI, Uvicorn, and the OpenAI Agents SDK.
- `mall-service/`: Python, FastAPI, Uvicorn, and deterministic in-memory commerce data.

## Users

Primary users are engineers, product learners, and course viewers who want to run and inspect an e-commerce Agent locally. They use the system during course preparation, demonstrations, and hands-on development, primarily at a desktop workstation.

## Product Purpose

The project provides a runnable teaching workspace for an e-commerce Agent. It combines a real Python Agent runtime, a deterministic mock commerce API, and a Next.js interface that includes product-stage demonstrations and a local service-status page. Success means a new contributor can install, start, and verify all three services with documented commands.

## Positioning

The Agent's business tools call a separate commerce service, while the browser can independently observe whether the web, Agent, and commerce processes are healthy. The structured demonstration surfaces remain useful as deterministic teaching material even when no model API key is configured.

## Operating Context

The repository is run locally from one checkout. The web app uses Next.js, the two Python services use FastAPI and Uvicorn, and local environment variables configure ports, service URLs, and model access. Course demo routes live under `/demo`; operational checks live at `/status`.

## Capabilities and Constraints

- Three independent demonstration pages: `/demo/stage-1`, `/demo/stage-2`, and `/demo/stage-3`, plus a `/demo` overview.
- A real `agent-service` uses the OpenAI Agents SDK and exposes an HTTP chat endpoint. The service starts without an API key, but live Agent requests require one.
- Agent tools call deterministic product and inventory endpoints in `mall-service`.
- `/status` checks the web request itself plus the health endpoints of both Python services.
- Local Mock commerce data only: no production database, authentication, scheduled jobs, payments, notifications, or telemetry.
- Shoppers use a fictional laptop-purchase scenario consistently across all three stages.
- Buttons, tabs, filters, expandable evidence, case switching, trace nodes, snapshots, and variant comparisons must work in the browser.
- Every page opens with a complete case rather than an empty onboarding state.
- The product uses Chinese interface copy and clearly labels simulated business data and actions.

## Brand Commitments

- Product name: AgentOS · 电商智能助理.
- Light enterprise AI SaaS visual direction with warm-white and low-saturation gray surfaces, restrained blue-purple accents, precise borders, and subtle shadows.
- Desktop-first screenshot quality; responsive layouts must remain usable and must not overflow horizontally.
- Prominent but restrained “演示数据 · Mock” labeling throughout the experience.

## Evidence on Hand

- Requirements: `docs/demo/下载 01-基础版电商Agent工作台.md`
- Requirements: `docs/demo/下载 02-进阶版电商Agent工作台.md`
- Requirements: `docs/demo/下载 03-Agent评估与优化工作台.md`
- Runnable services and local verification scripts live in this repository.
- No production data, real customer evidence, analytics, or real model outputs exist. None may be fabricated as verified facts.

## Product Principles

1. Make the system inspectable: configuration, dependencies, and failure states should be visible.
2. Preserve a short path from clone to verification.
3. Keep business simulation unmistakable while allowing the Agent runtime to be real.
4. Earn trust through precision: keep numbers, product facts, and statuses consistent across surfaces.
5. Keep the interface operational: every visible control should reveal useful local behavior.

## Accessibility & Inclusion

Use semantic controls, visible keyboard focus, non-color status labels, readable contrast, and layouts that do not require precision pointer input.
