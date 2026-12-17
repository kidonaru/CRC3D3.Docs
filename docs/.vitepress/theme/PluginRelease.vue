<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { pluginForPage, releaseDate } from '../plugins'

/**
 * 今のページに対応するプラグインの最新版と公開日を出す部品。Markdown に `<PluginRelease />` と書いて使う。
 * 対応するプラグインが `plugins.ts` に無いページに置くと例外を投げ、ビルドを失敗させる。
 */
const { page } = useData()

const plugin = computed(() => pluginForPage(page.value.relativePath, 'PluginRelease'))
</script>

<template>
  <span>{{ plugin.release.version }}<template v-if="plugin.release.date">（{{ releaseDate(plugin) }}）</template></span>
</template>
