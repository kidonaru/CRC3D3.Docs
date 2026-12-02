<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { pluginName, plugins } from '../plugins'
import CompareShot from './CompareShot.vue'

/**
 * 今のページに対応するプラグインのオフ／オン比較を出す部品。Markdown に `<PluginCompare />` と書いて使う。
 * 対応するプラグインが `plugins.ts` に無いページに置くと例外を投げ、ビルドを失敗させる。
 */
const { page } = useData()

const plugin = computed(() => {
  const path = page.value.relativePath
  const link = '/' + path.replace(/\.md$/, '')
  const found = plugins.find((entry) => entry.link === link)
  // 対応が無いときに何も出さない案は採らない。置き場所の誤りや plugins.ts への書き忘れに誰も気づけない
  if (!found) throw new Error(`PluginCompare: ${path} に対応するプラグインが plugins.ts に無い（link が ${link} の項目を探した）`)
  return found
})
</script>

<template>
  <figure class="plugin-compare">
    <CompareShot
      :off="withBase(plugin.shot.off)"
      :on="withBase(plugin.shot.on)"
      :alt="plugin.shot.alt"
      :label="pluginName(plugin)"
      eager
    />
    <figcaption class="caption">境界を左右に動かすと、オフとオンを見比べられます。</figcaption>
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
