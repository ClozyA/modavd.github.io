import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import VersionNote from './VersionNote.vue'
import PlatformArch from './PlatformArch.vue'
import OverallArch from './OverallArch.vue'
import TargetArch from './TargetArch.vue'
import './home.css'

// 默认主题，加上每个文档页正文上方的版本说明（doc-before 插槽，首页没有）。
// PlatformArch 是「各平台的引擎和客体」页里可以切换平台的分层图，OverallArch 是「整体架构」页开头的总图，
// TargetArch 是「各平台的引擎和客体」页里的预期架构。
export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'doc-before': () => h(VersionNote) }),
  enhanceApp({ app }) {
    app.component('PlatformArch', PlatformArch)
    app.component('OverallArch', OverallArch)
    app.component('TargetArch', TargetArch)
  },
} satisfies Theme
