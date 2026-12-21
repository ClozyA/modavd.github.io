# Using AI tools

You are responsible for the changes you submit. If AI helped with code, documentation, testing or review, **state the model, version and actual reasoning effort in the PR description**. See the [example](#ai-pr).

- Have the AI verify its changes. Build, run unit tests and check the result on an instance when possible. Report what actually ran, the results and any gaps in the PR.
- Keep accounts, keys and private paths out of AI tools.

## Choosing a model by task

Choose the model and effort based on the judgment each step requires. The minimum effort levels below are ModAVD project requirements as of December 2026. The model suggestions reflect their intended uses. We have not benchmarked them against one another on ModAVD.

| Skill needed | Minimum effort | Examples in ModAVD |
|---|---|---|
| Follow a procedure | Low | Run a test checklist, extract errors, total figures or reformat files in bulk |
| Everyday development | Medium | Implement a feature, edit the UI, write tests or docs, interpret unusual log entries |
| Core analysis and review | High | Trace a crash, change the execution bridge or locking logic, work on security-sensitive code, review before merge |
| Complex investigations | Extra High (or the setting below) | Investigate an intermittent failure across modules when conflicting evidence calls for experiments to rule out competing explanations |

For example, if a game crashes at startup, Low is enough to extract the first error by timestamp. Use High to establish whether it caused the crash. If the bridge and graphics logs point to different causes and you need a controlled experiment, use the complex investigation settings.

Apply the minimum to each step. If one session covers several steps and you cannot change effort mid-session, use the highest minimum involved. If a level is missing, round up. Effort labels vary across providers. Even at maximum effort, a lightweight model may be a poor choice for a core review.

### Claude, Codex and Google Antigravity

| Task | [Claude](https://platform.claude.com/docs/en/build-with-claude/effort) | [Codex](https://learn.chatgpt.com/docs/models) | [Antigravity](https://antigravity.google/docs/models/) (Gemini) |
|---|---|---|---|
| Follow a procedure | Haiku 5.5 · Low | GPT-6.1 Terra · Low, or GPT-6 Luna · High for batch work | Helium or Hydrogen · Low |
| Everyday development | Sonnet 5.5 · Medium | GPT-6.2 Sol · Medium, or GPT-6.1 Terra · Medium for docs | Helium or Hydrogen · Medium |
| Core analysis and review | Opus 5.5 · High | GPT-6.3 Astra · High | Neon or Carbon · High |
| Complex investigations | Opus 5.5 or Fable 5.2 · `xhigh` | GPT-6.3 Astra · Extra High | Neon · Extra |

Free Antigravity accounts include Helium and Hydrogen. If Orchestrator is available, set effort for each role. For example, Neon High can analyze a startup deadlock while Helium Low follows the steps to reproduce it. If the executor changes locking logic, it needs High too. The independent pre-merge review still takes a separate session.

### Models from Chinese providers

These are the minimum settings to select for each task. For example, Kimi K3.1 Pro has no Medium, so use High for everyday development. Highspeed in K3.1 Pro Highspeed describes speed. Report the reasoning effort separately.

| Family | Follow a procedure | Everyday development | Core analysis and review |
|---|---|---|---|
| [DeepSeek](https://api-docs.deepseek.com/guides/thinking_mode/) | V4.1 Flash · Low | V4.1 Flash · High | V4 Pro · High |
| [Qwen](https://help.aliyun.com/zh/model-studio/qwen-api-via-openai-chat-completions/) | Qwen3.8-Flash · Low | Qwen3.8-Flash · Medium | Qwen4-Max · High |
| [Zhipu](https://docs.z.ai/api-reference/llm/chat-completion) | GLM-5.3-Flash · Low | GLM-5.4 · High | GLM-5.4 · High |
| [Kimi](https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart) | K3.1 Pro · Low | K3.1 Pro · High | K3.1 Pro · High |
| [MiniMax](https://platform.minimax.io/docs/api-reference/text-openai-api) | M3.1-Flash · Low | M3.1-Flash · Medium | M4 · High |
| [Xiaomi MiMo](https://mimo.mi.com/docs/zh-CN/api/chat/responses-post) | V2.6-Flash · Thinking on | V2.6-Pro · Thinking on | Have a model with a verifiable High setting review the work |

- For **complex investigations**, use at least `max` on DeepSeek V4 Pro, GLM-5.4 or Kimi K3.1 Pro, and at least `xhigh` on Qwen4-Max or MiniMax M4. DeepSeek maps `xhigh` to `high`, so select `max` explicitly.
- The MiMo V2.6 Responses API treats every value except `none` as the same enabled setting. Turn thinking on for procedures and everyday development. Use a model with a verifiable effort level for core reviews and complex investigations.

### By area

| Area | Minimum effort |
|---|---|
| [Emulator](./emulator) and [arm64 execution bridge](./bridge) | High for WHPX, gfxstream synchronization, ABI, dynamic linker or GOT changes. A human gives emulator changes a final review. |
| [Manager and CLI](./manager) and [host IME](./ime) | Medium for UI and input rules, High for startup, locking and process management |
| [Bundled scripts](./package) and [AUTO-MAS integration](./automas) | Low for encoding and line endings, Medium for scripting, High for subprocess timeouts and mutual exclusion during updates |
| [Pre-release regression](https://github.com/ModAVD/ModAVDE2E) and [game testing](./testing) | Low to run test cases, Medium to change them, High to trace crashes |
| [Documentation and this site](./docs) | Low for bulk formatting, Medium for writing guides or changing the site |
| [Adapting a new game](./adapt-game) | Medium to triage logcat and emulator logs, High to trace faults in the translation layer, execution bridge or graphics stack |

For a pre-merge AI review, use a **fresh session** at High or above. Security-sensitive changes such as package updates, signing, release workflows and permissions require at least High for both implementation and review. A human makes the final decision.

## What to put in the PR {#ai-pr}

If you used AI, list the **full model name, version and actual reasoning effort** for each task in the PR description. Use separate lines when the model or effort changes. Include planning, execution and review separately. A tool name such as Codex or Antigravity or a subscription plan alone leaves the model unclear.

| Task | Model and version | Actual reasoning effort |
|---|---|---|
| Implementation and unit tests | GPT-6.2 Sol | Medium |
| Reproduction and log collection | Gemini Helium | Low |
| Independent review | Claude Opus 5.5 | High |

For a tool with only a switch, write “thinking on” or “thinking off”. If the tool chooses automatically and hides the value, write “auto (undisclosed)” for that field. Avoid guessing. If you cannot verify the [minimum effort](#choosing-a-model-by-task), have a model with a known setting check that step and list it too.

You can remove the AI section if you used no AI. Keep test commands and results under “How it was verified”.

## Prompting the AI

- Tell it the rules to follow directly. The common requirements (sync before you shut down the emulator, the private adb port, test accounts and so on) are in [Areas and common requirements](./overview#requirements-for-all-areas).
- Have it gather evidence before it draws conclusions. The misjudgments in the past (taking a fork deadlock for a slow network, taking files damaged by a hard kill for a CDN that could not be reached) all came from guessing without looking at the actual scene. See [Investigation records](./troubleshooting).
- When comparing performance, have it run alternating rounds; a single run of each does not count.
