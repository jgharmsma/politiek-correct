# PolitiekCorrect

Source code, research data and methodology of [politiekcorrect.com](https://politiekcorrect.com): a Dutch website that runs the numbers on government policy, theme by theme. The question per theme is how much better policy could be, and who gains or loses.

The idea in one line: **the AI analyses, the reader decides.** A system of AI agents collects sources, scores policy measures and produces the publishable text. The owner sets the method once and starts the runs, but does not pick numbers, measures or outcomes.

The site and most documents are in Dutch. The code and this README are in English where it helps.

## How it works

1. **Frame (kader):** per theme, measurable goals with an indicator, a scale and a source.
2. **Inventory:** current policy and candidate measures from party manifestos, advisory bodies and other countries, each with its origin and cost.
3. **Blind scoring:** measures are rewritten in a neutral template without origin or party language. Three independent scoring runs plus one mirror run score them, and only afterwards is the origin merged back.
4. **Calculation:** a deterministic model (`lib/rekenmodel/`) computes scores and picks the best package. Scores are never computed by an agent or by hand.
5. **Review:** a reviewer from a different model family checks each dossier against the methodology.
6. **Publication:** only data with the status `goedgekeurd` (approved) is shown. Every claim on the site has a source with a literal quote.

The full method, including the value choices and how they are tested for sensitivity, is in [`docs/methodiek.md`](docs/methodiek.md). Source rules are in [`docs/bronarchitectuur.md`](docs/bronarchitectuur.md).

## Repository layout

| Path | What |
|---|---|
| `app/` | The Next.js website (App Router) |
| `lib/` | Calculation model (`rekenmodel/`), argument tests, shared data and site constants |
| `onderzoek/` | All research results: sources, frames, inventories, scorings, dossiers and review reports. The site reads its data from here |
| `docs/` | Methodology, source architecture, handover notes and project history |
| `scripts/` | Checks (sources, numbers, consistency, injection scan) and helpers for the research pipeline |
| `.claude/agents/` | Instructions for the research and review agents |
| `AGENTS.md`, `CLAUDE.md` | Working rules for AI agents that touch this repository |

`onderzoek/runner/` holds the task descriptions that were sent to the research agents. It shows how the pipeline was actually run.

## Run it locally

Requires Node.js 22 or newer.

```bash
npm ci
npm run dev      # development server on http://localhost:3000
npm test         # tests for the calculation model and argument checks
npm run build    # production build (runs the consistency check first)
```

## What is not in this repository

- **Visitor submissions** from the ideas form. They are never committed.
- **Local infrastructure settings.** Scripts that talk to a research runner or a server read them from `scripts/lokaal.env`, which is not in git. See `scripts/lokaal.env.voorbeeld` for the variables.

## Status

Published so far: Wonen (housing) and Bestaanszekerheid (livelihood security). Zorg (healthcare) is in research. Other themes are not analysed yet.

This is a private, self-funded project without sponsors, advertising or clients. Errors and corrections are welcome: recalculation and the previous version are kept, and each item states which methodology version it was calculated with.

## License

- **Code** (`app/`, `lib/`, `scripts/`, configuration): MIT, see [`LICENSE`](LICENSE).
- **Research data and texts** (`onderzoek/`, `docs/`, and the published texts): CC BY 4.0, see [`LICENSE-DATA.md`](LICENSE-DATA.md). Use is allowed with attribution. Quotes from third-party sources in the dossiers remain subject to the rights of their authors.

## Author

Built by [Jaap Harmsma](https://jaapharmsma.nl).
