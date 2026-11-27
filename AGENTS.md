# Repository Guidance

## Purpose

This repository is a runnable e-commerce Agent teaching project with three applications:

- `web/`: Next.js App Router frontend.
- `agent-service/`: FastAPI service that owns the OpenAI Agents SDK runtime.
- `mall-service/`: deterministic mock commerce API.

`docs/` contains architecture, development guidance, and course demo briefs. `codex_sessions/` is reserved for exported Codex sessions from course preparation; do not rewrite or normalize those exports unless explicitly requested.

## Commands

Run commands from the repository root:

```bash
make install
make dev
make check
make test
make lint
make build
```

Use the default ports unless a task explicitly needs isolation:

- web: `3000`
- agent-service: `8001`
- mall-service: `8002`

## Architecture Boundaries

- Keep model orchestration and Agent tools in `agent-service/`.
- Keep commerce data and business API behavior in `mall-service/`.
- The web app may call both services, but must not import Python code.
- Agent tools call `mall-service` over HTTP so the system remains inspectable and independently runnable.
- A missing OpenAI API key must not prevent any service from starting or fail `/status`.

## Conventions

- Python: FastAPI, Pydantic v2, async HTTP with `httpx`, Ruff, and pytest.
- TypeScript: Next.js App Router, strict TypeScript, accessible semantic HTML.
- Keep user-visible product copy in Chinese unless a technical identifier is clearer.
- Clearly label deterministic teaching data as mock data.
- Do not commit real API keys or generated session exports containing secrets.

## Verification

For changes affecting startup or cross-service behavior, run `make check`. For ordinary changes, run the narrowest relevant test command and then:

```bash
make test
```

Do not report all services as verified unless the health endpoints and `/status` were actually requested successfully.
