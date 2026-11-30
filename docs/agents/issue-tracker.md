# Issue tracker

Use local Markdown under `.scratch/`, with one directory per feature.

- Publish the spec to `.scratch/<feature-slug>/spec.md`.
- Publish one file per implementation issue at `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbering from `01`.
- Create directories as needed. Fetch tickets by path or by number within the relevant feature.
- Record triage state in a `Status:` line near the top. Use the strings in [Triage labels](triage-labels.md).
- Append discussion under `## Comments` at the bottom of the file.

## Wayfinding operations

- Store the map in `.scratch/<effort>/map.md` and number its child tickets in `.scratch/<effort>/issues/` from `01`.
- Put the question in the ticket body. Record `Type:` as `research`, `prototype`, `grilling`, or `task`, and dependencies as `Blocked by: NN, NN`.
- Pick the lowest-numbered open, unclaimed ticket whose dependencies are all `resolved`. Save `Status: claimed` before starting.
- To resolve a ticket, add `## Answer`, set `Status: resolved`, and add a short summary and link under the map’s Decisions-so-far section.
