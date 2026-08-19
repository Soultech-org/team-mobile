# team-mobile (demo)

Mock **mobile** team module for the Soultech Engineering Ops Copilot portfolio.

This is not a real React Native app. It is a small JavaScript settings helper (the kind of logic a settings screen would call) used to seed PRs, issues, and CI so an AI triage agent has mixed-state work to inspect.

## Run locally

```bash
npm install
npm test
```

## Stack

- JavaScript settings module
- Jest + ESLint
- GitHub Actions: lint + test on PRs
