<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { pluginForPage, pluginName } from '../plugins'
import CompareShot from './CompareShot.vue'

/**
 * 今のページに対応するプラグインの画像を表示する部品。Markdown に `<PluginCompare />` と書いて使う。
 * 対応するプラグインが `plugins.ts` に無いページに置くと例外を投げ、ビルドを失敗させる。
 */
const { page } = useData()

const plugin = computed(() => pluginForPage(page.value.relativePath, 'PluginCompare'))
</script>

<template>
  <figure class="plugin-compare">
    <CompareShot
      :off="plugin.shot.off && withBase(plugin.shot.off)"
      :on="withBase(plugin.shot.on)"
      :alt="plugin.shot.alt"
      :label="pluginName(plugin)"
      eager
    />
    <figcaption v-if="plugin.shot.off" class="caption">境界を左右に動かすと、オフとオンを見比べられます。</figcaption>
  </figure>
</template>

<style scoped>
.plugin-compare {
  margin: 24px 0;
}

.caption {
  margin-top: 8px;
  font-size: 0.875rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
</style>
