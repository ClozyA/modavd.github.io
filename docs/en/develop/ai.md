# Using AI tools

You can use AI tools to write code and investigate problems. There are only two rules:

- **Have the AI test its own changes**: compile, run the unit tests, and if you can start an instance, start one and look at the result. State in the PR what you tested and what the result was.
- **Do not give accounts, keys or private paths to AI tools.**

## Choosing a model by task

These recommendations reflect how we work on ModAVD in December 2026. Check which models and reasoning settings are available in [Claude](https://platform.claude.com/docs/en/models/overview) or [Codex](https://learn.chatgpt.com/docs/models).

| Task | Claude | GPT (Codex) |
|---|---|---|
| Organize logs, reformat files in bulk, check lists | Haiku 5.5 | GPT-6 Luna |
| Follow a test plan, read logs, monitor progress, write docs | Sonnet 5.5 | GPT-6.1 Terra |
| Implement routine features, edit the UI, maintain CI and scripts | Sonnet 5.5 | GPT-6.2 Sol |
| Trace crashes, change the execution bridge, review high-risk changes | Opus 5.5 | GPT-6.3 Astra |
| Investigate a failure across modules when repeated checks still leave it unexplained | Try Fable 5.2 if Opus at higher effort falls short | Increase reasoning effort on GPT-6.3 Astra |

Start with medium effort for everyday development. If a game crashes at launch, ask Terra or Sonnet to find the first error in the logs. If the investigation leads to the execution bridge or a graphics thread, give Astra or Opus the reproduction steps, relevant logs and causes you have ruled out.

Before merging a PR, ask Opus or Astra to review it in a fresh session. For security-sensitive changes such as package updates, signing, release workflows and permissions, Sonnet or Sol can draft the code. **A human makes the final review** after the model checks it.

### By area

| Area | Where to start | When to switch models or adjust effort |
|---|---|---|
| [Emulator](./emulator) | Opus or Astra | Use high effort for WHPX or gfxstream synchronization issues and crashes. Have a human review the change last. |
| [arm64 execution bridge](./bridge) | Opus or Astra | Use high effort for ABI, dynamic linker or GOT changes. |
| [Manager and CLI](./manager) | Sonnet or Sol for UI and routine features | Ask Opus or Astra to review startup, locking, process management and package updates. |
| [Host IME](./ime) | Sonnet or Sol | Medium effort is enough for clear input rules. |
| [Bundled scripts](./package) | Sonnet or Sol | Use Haiku or Luna to check line endings and encoding. |
| Pre-release regression ([ModAVDE2E](https://github.com/ModAVD/ModAVDE2E)) | Sonnet or Terra to run tests | Use Sonnet or Sol to edit test scripts and Opus or Astra to trace failures across modules. |
| [Documentation and this site](./docs) | Sonnet or Terra | Use Haiku or Luna for bulk formatting. |
| [AUTO-MAS integration](./automas) | Sonnet or Sol | Ask Opus or Astra to review subprocesses, timeouts and mutual exclusion during updates. |
| [Game testing](./testing) | Sonnet or Terra to run tests and read logs | Use Haiku or Luna to organize logs and total the figures. |
| [Adapting a new game](./adapt-game) | Sonnet or Sol for steps 1 and 2 and log classification in step 3 | Use Opus or Astra to trace faults in the translation layer, execution bridge or graphics stack. |

## Prompting the AI

- Tell it the rules to follow directly. The common requirements (sync before you shut down the emulator, the private adb port, test accounts and so on) are in [Areas and common requirements](./overview#requirements-for-all-areas).
- Have it gather evidence before it draws conclusions. The misjudgments in the past (taking a fork deadlock for a slow network, taking files damaged by a hard kill for a CDN that could not be reached) all came from guessing without looking at the actual scene. See [Investigation records](./troubleshooting).
- When comparing performance, have it run alternating rounds; a single run of each does not count.
