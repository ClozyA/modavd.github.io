# 用 AI 工具协助

可以用 AI 工具写代码、查问题。规矩只有两条：

- **改动要让 AI 自己测过**：编译、跑单元测试，能开实例的就开实例看结果，在 PR 里写明测了什么、结果如何。
- **不要把账号、密钥、私人路径交给 AI 工具。**

## 按活选模型

以下是 ModAVD 的选型建议（2026 年 12 月）。模型和推理选项以你在 [Claude](https://platform.claude.com/docs/en/models/overview) 或 [Codex](https://learn.chatgpt.com/docs/models) 里能选到的为准。

| 什么活 | Claude | GPT（Codex） |
|---|---|---|
| 整理日志、批量改格式、核对清单 | Haiku 5.5 | GPT-6 Luna |
| 按步骤跑测试、读日志、盯进度、写文档 | Sonnet 5.5 | GPT-6.1 Terra |
| 写普通功能、改界面、维护 CI 和脚本 | Sonnet 5.5 | GPT-6.2 Sol |
| 查崩溃根因、改执行桥、审查高风险改动 | Opus 5.5 | GPT-6.3 Astra |
| 跨多个模块反复排查，已有证据仍解释不了故障 | Opus 提高推理强度后仍查不清，再试 Fable 5.2 | GPT-6.3 Astra，提高推理强度 |

日常开发从中等推理强度开始。比如游戏启动时闪退，先让 Terra 或 Sonnet 从日志里找出最早的异常。如果还要追到执行桥或图形线程，换用 Astra 或 Opus，带上复现步骤、关键日志和已经排除的原因。

合 PR 前，另开会话让 Opus 或 Astra 审查。整包更新、签名、发版 workflow、权限等涉及安全的改动，可以先用 Sonnet 或 Sol 写，模型审完后**最后由人审**。

### 按分区

| 分区 | 从哪里开始 | 什么时候换模型或调整推理强度 |
|---|---|---|
| [模拟器本体](./emulator) | Opus 或 Astra | 排查 WHPX、gfxstream 同步问题或崩溃时直接用高档，最后由人审 |
| [arm64 执行桥](./bridge) | Opus 或 Astra | 涉及 ABI、动态链接器或 GOT 改写时直接用高档 |
| [管理器和命令行](./manager) | 界面和普通功能用 Sonnet 或 Sol | 开机流程、并发锁、进程管理和整包更新交给 Opus 或 Astra 复核 |
| [宿主输入法](./ime) | Sonnet 或 Sol | 输入规则明确时用中档即可 |
| [随包脚本](./package) | Sonnet 或 Sol | 只查换行和编码，用 Haiku 或 Luna 即可 |
| 发版前回归（[ModAVDE2E](https://github.com/ModAVD/ModAVDE2E)） | 跑用例用 Sonnet 或 Terra | 改测试脚本用 Sonnet 或 Sol，追查跨模块失败用 Opus 或 Astra |
| [文档和本站](./docs) | Sonnet 或 Terra | 批量调整格式用 Haiku 或 Luna 即可 |
| [AUTO-MAS 对接](./automas) | Sonnet 或 Sol | 子进程、超时和更新互斥交给 Opus 或 Astra 复核 |
| [游戏实测](./testing) | 跑测试、看日志用 Sonnet 或 Terra | 整理日志、汇总数字用 Haiku 或 Luna 即可 |
| [适配新游戏](./adapt-game) | 前两步和第三步的日志分类用 Sonnet 或 Sol | 查转译层、执行桥或图形问题的根因用 Opus 或 Astra |

## 给 AI 的提示

- 把要守的规矩直接告诉它：通用要求（关模拟器先 sync、adb 用私有端口、测试账号这些）见[分区一览和通用要求](./overview#所有分区都适用的要求)。
- 让它先取证再下结论。以前误判过的几次（把 fork 死锁当成网络慢、把硬杀弄坏的文件当成 CDN 连不上），都是没拿现场就猜。见[排查记录](./troubleshooting)。
- 对比性能时让它交替多轮跑，只跑一次比一次不算数。
