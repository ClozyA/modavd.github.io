# 用 AI 工具协助

用 AI 写代码、改文档、跑测试或审查时，提交者对结果负责。**PR 正文必须写明实际用过的模型（含版本）和推理强度**，见[填写示例](#ai-pr)。

- 让 AI 自己验证改动。编译、跑单元测试，能开实例就开实例看结果。在 PR 里写清实际跑了什么、结果和没测的部分。
- 不要把账号、密钥或私人路径交给 AI 工具。

## 按活选模型

先看这一步需要 AI 做什么判断，再选模型和推理强度。下表是 ModAVD 的最低要求（2026 年 12 月）。表中的模型是按用途推荐的，项目还没做过跨厂商对比测试。

| 需要的能力 | 最低推理强度 | 在 ModAVD 里做什么 |
|---|---|---|
| 按步骤执行 | Low | 按清单跑测试、提取报错、汇总数字、批量改格式 |
| 日常开发 | Medium | 根据需求写功能、改界面、写测试和文档、判断日志里的异常 |
| 核心分析与审查 | High | 查崩溃根因、改执行桥或并发逻辑、处理安全相关改动、合并前审查 |
| 疑难排障 | Extra High（或下表对应档） | 跨模块追查间歇性故障，已有证据互相矛盾，需要设计实验排除多个原因 |

例如游戏启动时闪退，按时间摘出第一条报错用 Low 就够了。要判断它是不是崩溃原因，升到 High。若执行桥和图形线程的日志指向不同原因，还得设计对照实验，就按疑难排障选。

每一步都按实际任务定档。如果同一会话不能中途调档，就按其中要求最高的步骤选。没有对应档位时向上选。各家同名档位的能力有差异，轻量模型开到最高档也未必适合审查核心改动。

### Claude、Codex 和 Google Antigravity

| 任务 | [Claude](https://platform.claude.com/docs/en/build-with-claude/effort) | [Codex](https://learn.chatgpt.com/docs/models) | [Antigravity](https://antigravity.google/docs/models/)（Gemini） |
|---|---|---|---|
| 按步骤执行 | Haiku 5.5 · Low | GPT-6.1 Terra · Low，批量整理可用 GPT-6 Luna · High | Helium 或 Hydrogen · Low |
| 日常开发 | Sonnet 5.5 · Medium | GPT-6.2 Sol · Medium，文档可用 GPT-6.1 Terra · Medium | Helium 或 Hydrogen · Medium |
| 核心分析与审查 | Opus 5.5 · High | GPT-6.3 Astra · High | Neon 或 Carbon · High |
| 疑难排障 | Opus 5.5 或 Fable 5.2 · `xhigh` | GPT-6.3 Astra · Extra High | Neon · Extra |

Antigravity 免费账号可以用 Helium 和 Hydrogen。能选 Orchestrator 时，按分工分别设强度。比如让 Neon High 分析开机死锁，让 Helium Low 按清单复现。执行模型要改锁逻辑时，它自己也要达到 High。合并前的独立审查仍要另开会话。

### 国产模型

下表把项目要求换算成各模型可选的档位。比如 Kimi K3.1 Pro 没有 Medium，日常开发直接选 High。K3.1 Pro Highspeed 的 Highspeed 指速度，仍要写清推理强度。

| 模型系列 | 按步骤执行 | 日常开发 | 核心分析与审查 |
|---|---|---|---|
| [DeepSeek](https://api-docs.deepseek.com/guides/thinking_mode/) | V4.1 Flash · Low | V4.1 Flash · High | V4 Pro · High |
| [通义千问](https://help.aliyun.com/zh/model-studio/qwen-api-via-openai-chat-completions/) | Qwen3.8-Flash · Low | Qwen3.8-Flash · Medium | Qwen4-Max · High |
| [智谱](https://docs.z.ai/api-reference/llm/chat-completion) | GLM-5.3-Flash · Low | GLM-5.4 · High | GLM-5.4 · High |
| [Kimi](https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart) | K3.1 Pro · Low | K3.1 Pro · High | K3.1 Pro · High |
| [MiniMax](https://platform.minimax.io/docs/api-reference/text-openai-api) | M3.1-Flash · Low | M3.1-Flash · Medium | M4 · High |
| [小米 MiMo](https://mimo.mi.com/docs/zh-CN/api/chat/responses-post) | V2.6-Flash · 开启思考 | V2.6-Pro · 开启思考 | 交给能明确选 High 的模型复核 |

- **疑难排障**用 DeepSeek V4 Pro、GLM-5.4 或 Kimi K3.1 Pro 时最低选 `max`，用 Qwen4-Max 或 MiniMax M4 时最低选 `xhigh`。DeepSeek 会把 `xhigh` 映射到 `high`，要显式选 `max`。
- MiMo V2.6 的 Responses API 只区分开关，非 `none` 的档位效果相同。执行和日常开发至少开启思考。核心审查和疑难排障要用能确认达到相应强度的模型。

### 按分区

| 分区 | 最低要求 |
|---|---|
| [模拟器本体](./emulator)、[arm64 执行桥](./bridge) | WHPX、gfxstream 同步、ABI、动态链接器或 GOT 改动从 High 起，模拟器本体改动最后由人审 |
| [管理器和命令行](./manager)、[宿主输入法](./ime) | 界面和输入规则从 Medium 起，开机流程、并发锁和进程管理从 High 起 |
| [随包脚本](./package)、[AUTO-MAS 对接](./automas) | 查换行和编码用 Low，改脚本用 Medium，处理子进程超时和更新互斥用 High |
| [发版前回归](https://github.com/ModAVD/ModAVDE2E)、[游戏实测](./testing) | 执行现有用例用 Low，修改用例用 Medium，查崩溃根因用 High |
| [文档和本站](./docs) | 批量调格式用 Low，写说明和改站点用 Medium |
| [适配新游戏](./adapt-game) | 读 logcat 和模拟器日志做初步判断用 Medium，追查转译层、执行桥或图形问题用 High |

用 AI 做合并前审查时，**另开会话**，至少用 High。整包更新、签名、发版 workflow、权限等涉及安全的改动，编写和审查都至少用 High，最后由人审。

## PR 里怎么写 {#ai-pr}

只要用了 AI，就在 PR 正文按任务写出**模型全名和版本、实际推理强度**。换过模型或强度就分行写，规划、执行和审查分别列出。只写工具名（如 Codex、Antigravity）或套餐名，别人看不出用了哪个模型。

| 任务 | 模型名称和版本 | 实际推理强度 |
|---|---|---|
| 实现和单元测试 | GPT-6.2 Sol | Medium |
| 复现和收集日志 | Gemini Helium | Low |
| 独立审查 | Claude Opus 5.5 | High |

工具只提供开关就写「思考已开启」或「思考已关闭」。自动选择且查不到实际值，就在对应项写「自动（未显示）」，不要猜。如果无法确认是否达到[最低推理强度](#按活选模型)，用能确认档位的模型复核这一步，把复核记录也写上。

没用 AI 可以删掉模板里的 AI 段。测试命令和结果仍写在「怎么验证的」里。

## 给 AI 的提示

- 把要守的规矩直接告诉它：通用要求（关模拟器先 sync、adb 用私有端口、测试账号这些）见[分区一览和通用要求](./overview#所有分区都适用的要求)。
- 让它先取证再下结论。以前误判过的几次（把 fork 死锁当成网络慢、把硬杀弄坏的文件当成 CDN 连不上），都是没拿现场就猜。见[排查记录](./troubleshooting)。
- 对比性能时让它交替多轮跑，只跑一次比一次不算数。
