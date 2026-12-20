<script setup lang="ts">
import { computed } from 'vue'

// 「各平台的引擎和客体」页的预期架构：按层和平台列出打算做成什么样。
// done 已经这样；planned 预期、还没做；open 未定；na 不适用或保持现状。
const props = defineProps<{ lang?: 'zh' | 'en' }>()

type State = 'done' | 'planned' | 'open' | 'na'
type Cell = [span: 1 | 2 | 3, text: string, state: State]
interface Row { label: string; cells: Cell[] }

const zh = {
  title: 'ModAVD 预期的架构',
  desc: '按层和平台列出预期的做法，分已经这样、预期还没做、未定三种。',
  cols: ['Windows x64', 'Linux x64', 'macOS'],
  legend: { done: '已经这样', planned: '预期，还没做', open: '未定' },
  rows: [
    { label: '管理器', cells: [[3, 'ModAVDManager：一份代码，三个平台共用', 'done']] },
    { label: '引擎', cells: [[1, '自编 QEMU 11', 'done'], [1, '自编 QEMU 11', 'planned'], [1, '未定', 'open']] },
    { label: '窗口', cells: [[1, '独立的 fishtank 包', 'planned'], [1, 'fishtank，同一套补丁', 'planned'], [1, '未定', 'open']] },
    { label: '虚拟化', cells: [[1, 'WHPX', 'done'], [1, 'KVM', 'done'], [1, 'Hypervisor.framework', 'done']] },
    { label: '客体镜像', cells: [[2, 'Android 17 Play 镜像，x86_64，文件不改', 'done'], [1, '未定', 'open']] },
    { label: 'KernelSU 模块', cells: [[1, '随包', 'done'], [1, '要接上', 'planned'], [1, '没有', 'na']] },
    { label: '转译库', cells: [[2, '经模块挂上，可换成 Digitalis', 'planned'], [1, '不需要', 'na']] },
    { label: '经典引擎', cells: [[1, '1.0 起不随包', 'planned'], [1, '不再用官方包', 'planned'], [1, '还在用', 'na']] },
    { label: '发版', cells: [[1, 'v* Release', 'done'], [1, 'linux-v* Release', 'planned'], [1, 'macos-v* Release', 'planned']] },
    { label: '编译', cells: [[3, '引擎、窗口、组包都在 GitHub 上编，本机只留上机回归', 'planned']] },
  ] as Row[],
}

const en = {
  title: 'The architecture ModAVD is heading for',
  desc: 'What is planned for each layer on each platform: already there, planned and not done yet, or undecided.',
  cols: ['Windows x64', 'Linux x64', 'macOS'],
  legend: { done: 'Already there', planned: 'Planned, not done yet', open: 'Undecided' },
  rows: [
    { label: 'Manager', cells: [[3, 'ModAVDManager: one codebase for all three platforms', 'done']] },
    { label: 'Engine', cells: [[1, 'Own build, QEMU 11', 'done'], [1, 'Own build, QEMU 11', 'planned'], [1, 'Undecided', 'open']] },
    { label: 'Window', cells: [[1, 'Standalone fishtank', 'planned'], [1, 'fishtank, same patches', 'planned'], [1, 'Undecided', 'open']] },
    { label: 'Virtualization', cells: [[1, 'WHPX', 'done'], [1, 'KVM', 'done'], [1, 'Hypervisor.framework', 'done']] },
    { label: 'Guest image', cells: [[2, 'Android 17 Play image, x86_64, files unmodified', 'done'], [1, 'Undecided', 'open']] },
    { label: 'KernelSU module', cells: [[1, 'In the package', 'done'], [1, 'To be added', 'planned'], [1, 'None', 'na']] },
    { label: 'Translator', cells: [[2, 'Mounted by the module; can switch to Digitalis', 'planned'], [1, 'Not needed', 'na']] },
    { label: 'Classic engine', cells: [[1, 'Not packaged from 1.0', 'planned'], [1, 'Official package dropped', 'planned'], [1, 'Still in use', 'na']] },
    { label: 'Releases', cells: [[1, 'v* releases', 'done'], [1, 'linux-v* releases', 'planned'], [1, 'macos-v* releases', 'planned']] },
    { label: 'Builds', cells: [[3, 'Engine, window and packaging built on GitHub; only device tests stay local', 'planned']] },
  ] as Row[],
}

const t = computed(() => (props.lang === 'en' ? en : zh))

const COL_X = [140, 330, 520]
const COL_W = 180
const GAP = 10
const boxes = computed(() =>
  t.value.rows.map((row, r) => {
    let col = 0
    const y = 48 + r * 50
    return {
      label: row.label,
      y,
      cells: row.cells.map(([span, text, state]) => {
        const x = COL_X[col]
        const w = COL_W * span + GAP * (span - 1)
        col += span
        return { x, w, text, state }
      }),
    }
  }),
)
</script>

<template>
  <div class="ta">
    <svg viewBox="0 0 716 552" role="img" class="ta-svg">
      <title>{{ t.title }}</title>
      <desc>{{ t.desc }}</desc>
      <text v-for="(c, i) in t.cols" :key="'h' + i" class="ta-h" :x="COL_X[i] + 90" y="24">{{ c }}</text>
      <template v-for="row in boxes" :key="row.label">
        <text class="ta-l" x="16" :y="row.y + 20">{{ row.label }}</text>
        <g v-for="(c, i) in row.cells" :key="row.label + i" :class="c.state">
          <rect :x="c.x" :y="row.y" :width="c.w" height="40" rx="8" />
          <text class="ta-t" :x="c.x + c.w / 2" :y="row.y + 20">{{ c.text }}</text>
        </g>
      </template>
    </svg>
    <div class="ta-foot">
      <span><i class="sw done" />{{ t.legend.done }}</span>
      <span><i class="sw planned" />{{ t.legend.planned }}</span>
      <span><i class="sw open" />{{ t.legend.open }}</span>
    </div>
  </div>
</template>

<style scoped>
.ta { margin: 16px 0 24px; }
.ta-svg { display: block; width: 100%; height: auto; }
.ta-h { font-size: 14px; font-weight: 600; fill: var(--vp-c-text-1); text-anchor: middle; dominant-baseline: central; }
.ta-l { font-size: 12px; fill: var(--vp-c-text-2); dominant-baseline: central; }
.ta-t { font-size: 13px; font-weight: 500; fill: var(--vp-c-text-1); text-anchor: middle; dominant-baseline: central; }
.done rect { fill: var(--vp-c-brand-soft); stroke: var(--vp-c-brand-1); stroke-width: 1; }
.planned rect { fill: var(--vp-c-warning-soft); stroke: var(--vp-c-warning-1); stroke-width: 1; }
.open rect { fill: none; stroke: var(--vp-c-text-3); stroke-width: 1; stroke-dasharray: 4 3; }
.na rect { fill: var(--vp-c-bg-soft); stroke: var(--vp-c-divider); stroke-width: 1; }
.open .ta-t, .na .ta-t { fill: var(--vp-c-text-2); font-weight: 400; }
.ta-foot { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 8px; font-size: 13px; color: var(--vp-c-text-2); }
.ta-foot span { display: inline-flex; align-items: center; gap: 6px; }
.sw { display: inline-block; width: 14px; height: 14px; border-radius: 4px; }
.sw.done { background: var(--vp-c-brand-soft); border: 1px solid var(--vp-c-brand-1); }
.sw.planned { background: var(--vp-c-warning-soft); border: 1px solid var(--vp-c-warning-1); }
.sw.open { border: 1px dashed var(--vp-c-text-3); }
</style>
