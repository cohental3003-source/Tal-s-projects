# CLAUDE.md — AI Assistant Guide for Tal-s-projects

This file provides context and conventions for AI assistants (Claude Code and others) working on this repository.

---

## Repository Overview

**Name:** Tal-s-projects
**State:** Freshly initialized — no source code, dependencies, or tooling have been added yet.
**Remote:** `http://local_proxy@127.0.0.1:40033/git/cohental3003-source/Tal-s-projects`

As of the last analysis (2026-02-18), the repository contains only:
- `README.md` — a single-line project title
- `CLAUDE.md` — this file

This document will grow as the project evolves. Update it whenever significant new tooling, patterns, or conventions are introduced.

---

## Git Workflow

### Branch Naming

Claude Code feature branches follow this pattern:
```
claude/<task-slug>-<session-id>
```
Example: `claude/claude-md-mlru0l4qouqiwmbj-41O1B`

Always develop on the designated branch and push to it — never to `master`/`main` without explicit permission.

### Commit Conventions

Write clear, descriptive commit messages in the imperative mood:
```
Add user authentication module
Fix off-by-one error in pagination logic
Update CLAUDE.md with testing conventions
```

### Pushing Changes

Always use the `-u` flag on first push:
```bash
git push -u origin <branch-name>
```

If push fails due to a network error, retry with exponential backoff: 2s → 4s → 8s → 16s.

---

## Project Setup (To Be Defined)

The project does not yet have a language, framework, or build system. When one is chosen, document the following here:

### Getting Started
```bash
# Example placeholder — replace with real setup commands
# git clone <repo-url>
# cd Tal-s-projects
# <install dependencies>
# <run dev server>
```

### Environment Variables
- Copy `.env.example` to `.env` and fill in the required values (once created).

---

## Development Conventions (To Be Defined)

Once the tech stack is established, document:

- **Language / Runtime** — e.g., Node.js 20, Python 3.12, Go 1.22
- **Framework** — e.g., Express, FastAPI, React, Next.js
- **Package manager** — e.g., `npm`, `pnpm`, `yarn`, `pip`, `cargo`
- **Linter / Formatter** — e.g., ESLint + Prettier, Ruff, gofmt
- **Code style** — file naming conventions, module structure

---

## Testing (To Be Defined)

Once a testing framework is chosen, document:

- **Framework** — e.g., Jest, pytest, Go test
- **How to run tests:**
  ```bash
  # e.g.: npm test | pytest | go test ./...
  ```
- **Test file location** — e.g., co-located with source, `/tests`, `/__tests__`
- **Coverage requirements** — any minimum thresholds

---

## Build & Deployment (To Be Defined)

Document when applicable:

- **Build command** — e.g., `npm run build`
- **Docker** — Dockerfile location, compose setup
- **CI/CD** — GitHub Actions workflows (`.github/workflows/`)
- **Environments** — dev / staging / production distinctions

---

## Key Principles for AI Assistants

These apply regardless of tech stack:

1. **Read before modifying** — always read a file before editing it.
2. **Minimal changes** — only modify what is directly necessary; avoid refactoring unrelated code.
3. **No security regressions** — do not introduce SQL injection, XSS, command injection, or other OWASP Top 10 vulnerabilities.
4. **No unused code** — delete dead code rather than commenting it out or marking it with `_unused`.
5. **No speculative features** — implement what is asked; do not add hypothetical future functionality.
6. **Update this file** — when new tooling, frameworks, or conventions are established, update the relevant sections of CLAUDE.md.

---

## Updating This File

Whenever a significant change is made to the project (new framework, test setup, CI pipeline, coding standards), update the relevant section(s) above. Keep entries factual and concise — this file is a reference, not a tutorial.
