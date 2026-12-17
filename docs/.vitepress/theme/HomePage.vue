<script setup lang="ts">
import { withBase } from 'vitepress'
import { pluginName, plugins, releaseDate } from '../plugins'
import CompareShot from './CompareShot.vue'

type SetupStep = {
  title: string
  body: string
  linkText: string
  link: string
}

const steps: SetupStep[] = [
  {
    title: 'BepInEx を入れる',
    body: 'BepInEx 5.4.23.6（win_x64）をゲームフォルダに展開し、BepInEx.cfg を 1 か所書き換えます。',
    linkText: 'BepInEx の導入',
    link: '/guide/bepinex',
  },
  {
    title: 'プラグインを入れる',
    body: 'ゲームを終了し、配布用の zip をゲームフォルダに展開します。',
    linkText: 'プラグインの導入・更新・削除',
    link: '/guide/install-plugin',
  },
  {
    title: '動作を確かめる',
    body: 'ゲームを起動し、一覧のキーで設定ウィンドウを開きます。FieldJump の場合は、フィールドで Space を押してジャンプできるか確かめます。',
    linkText: 'うまく動かないとき',
    link: '/guide/troubleshooting',
  },
]

/** 公開日の新しい順に、日付を目立たせるプラグインの数 */
const highlightedReleaseCount = 3

const recentlyReleased = new Set(
  plugins.filter((plugin) => plugin.release.date)
    .sort((a, b) => releaseDate(b).localeCompare(releaseDate(a)))
    .slice(0, highlightedReleaseCount),
)

const officialSite = 'https://crc3d3.jp/index.html'

const author = {
  handle: '@kidonaru',
  link: 'https://twitter.com/kidonaru',
  icon: '/twitter_icon.png',
}
</script>

<template>
  <div class="home">
    <section class="hero">
      <div class="inner">
        <div class="masthead">
          <h1 class="title">CRC3D3 Plugins</h1>
          <a class="author" :href="author.link" target="_blank" rel="noopener">
            <img class="author-icon" :src="withBase(author.icon)" alt="" width="160" height="160" />
            {{ author.handle }}
          </a>
        </div>
        <p class="lead">
          <a class="text-link" :href="officialSite" target="_blank" rel="noopener">カスタムロマンスシティ3D3</a> 向けの、BepInEx 5 で動く {{ plugins.length }} つのプラグインです。比較画像の境界を左右に動かすと、オフとオンを見比べられます。
        </p>
        <a class="setup-link" href="#setup">導入の手順へ</a>

        <ul class="plugin-list" aria-label="プラグイン">
          <li v-for="(plugin, i) in plugins" :key="plugin.link" class="plugin">
            <CompareShot
              :off="plugin.shot.off && withBase(plugin.shot.off)"
              :on="withBase(plugin.shot.on)"
              :alt="plugin.shot.alt"
              :label="pluginName(plugin)"
              :eager="i === 0"
            />
            <div class="plugin-text">
              <div class="plugin-head">
                <h2 class="plugin-name">
                  <a class="plugin-link" :href="withBase(plugin.link)"><span v-for="part in plugin.nameParts" :key="part" class="plugin-name-part">{{ part }}</span></a>
                </h2>
                <span class="key-tag"><span class="visually-hidden">操作キー </span>{{ plugin.key }}</span>
              </div>
              <p class="plugin-what">{{ plugin.what }}</p>
              <p class="plugin-release" :class="{ 'plugin-release--new': recentlyReleased.has(plugin) }">{{ plugin.release.version }}<template v-if="plugin.release.date">・{{ releaseDate(plugin) }} 更新</template></p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section id="setup" class="setup">
      <div class="inner">
        <h2 class="setup-title">導入は {{ steps.length }} 手順</h2>
        <ol class="steps">
          <li v-for="(step, i) in steps" :key="step.link" class="step">
            <span class="step-number">{{ i + 1 }}</span>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-body">{{ step.body }}</p>
            <a class="text-link step-link" :href="withBase(step.link)">{{ step.linkText }}</a>
          </li>
        </ol>
      </div>
    </section>

    <section class="notes">
      <div class="inner">
        <p class="note">
          MOD は KISS のサポート対象外です。利用の条件は<a class="text-link" :href="withBase('/terms')">規約・ライセンス</a>にあります。
        </p>
        <p class="note">
          プラグインを開発する人向けに、稼働中のゲームへ C# を送って調べる <a class="text-link" :href="withBase('/dev/dev-bridge')">DevBridge</a> もあります。
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  --home-max-width: 1152px;
  --home-gutter: 24px;
  --home-column-gap: 32px;
  --home-row-gap: 48px;

  --key-line-width: 2px;
  --author-icon-size: 40px;
  --key-tag-radius: 8px;
  --key-tag-depth: 3px;

  font-family: var(--crc-font-text);
  font-feature-settings: 'palt';
  word-break: auto-phrase;
  line-break: strict;
}

@media (min-width: 960px) {
  .home {
    --home-gutter: 48px;
  }
}

.inner {
  max-width: calc(var(--home-max-width) + 2 * var(--home-gutter));
  margin: 0 auto;
  padding: 0 var(--home-gutter);
}

.hero {
  padding: 40px 0 72px;
  background-color: var(--crc-wash);
}

@media (min-width: 960px) {
  .hero {
    padding: 64px 0 96px;
  }
}

.masthead {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
}

.title {
  margin: 0;
  font-family: var(--crc-font-display);
  font-size: clamp(1.75rem, 2.4vw + 1rem, 2.75rem);
  font-weight: 700;
  line-height: 1.25;
  color: var(--crc-ink);
}

.author {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: calc(var(--author-icon-size) / 2);
  font-family: var(--crc-font-display);
  font-size: 1rem;
  font-weight: 500;
  color: var(--crc-ink-soft);
  text-decoration: none;
}

.author:hover,
.author:focus-visible {
  color: var(--crc-ink);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.author:focus-visible {
  outline: 3px solid var(--crc-ink);
  outline-offset: 4px;
}

.author-icon {
  width: var(--author-icon-size);
  height: var(--author-icon-size);
  border: var(--key-line-width) solid var(--crc-key-line);
  border-radius: 50%;
  background-color: var(--crc-key-top);
  object-fit: cover;
}

.lead {
  max-width: 36em;
  margin: 20px 0 0;
  font-size: 1.0625rem;
  font-weight: 500;
  line-height: 1.9;
  color: var(--crc-ink-soft);
}

.setup-link {
  display: inline-block;
  margin-top: 16px;
  font-weight: 700;
  color: var(--crc-ink);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.plugin-list {
  display: grid;
  gap: var(--home-row-gap) var(--home-column-gap);
  margin: var(--home-row-gap) 0 0;
  padding: 0;
  list-style: none;
}

@media (min-width: 820px) {
  .plugin-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.plugin-text {
  position: relative;
  margin-top: 16px;
}

.plugin-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}

.plugin-name {
  margin: 0;
  font-family: var(--crc-font-display);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--crc-ink);
}

.plugin-link {
  color: inherit;
  text-decoration: none;
}

.plugin-link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 8px;
}

.plugin-link:hover,
.plugin-link:focus-visible {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.plugin-link:focus-visible {
  outline: none;
}

.plugin-link:focus-visible::after {
  outline: 3px solid var(--crc-ink);
  outline-offset: 6px;
}

.plugin-name-part {
  display: inline-block;
}

.key-tag {
  margin-bottom: var(--key-tag-depth);
  padding: 2px 8px;
  border: var(--key-line-width) solid var(--crc-key-line);
  border-radius: var(--key-tag-radius);
  background-color: var(--crc-key-top);
  box-shadow:
    0 var(--key-tag-depth) 0 calc(-1 * var(--key-line-width)) var(--crc-key-side),
    0 var(--key-tag-depth) 0 0 var(--crc-key-line);
  font-family: var(--crc-font-display);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.5;
  color: var(--crc-key-legend);
  white-space: nowrap;
}

.plugin-what {
  margin: 8px 0 0;
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.75;
  color: var(--crc-ink-soft);
  text-wrap: pretty;
}

.plugin-release {
  margin: 4px 0 0;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--crc-ink-soft);
  font-variant-numeric: tabular-nums;
}

.plugin-release--new {
  font-weight: 700;
  color: var(--crc-new);
}

.setup {
  padding-top: 72px;
  scroll-margin-top: var(--vp-nav-height);
}

.setup-title {
  margin: 0;
  font-family: var(--crc-font-text);
  font-size: 1.75rem;
  font-weight: 900;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}

.steps {
  display: grid;
  gap: 40px;
  margin: 32px 0 0;
  padding: 0;
  list-style: none;
}

@media (min-width: 960px) {
  .steps {
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
  }
}

.step {
  padding-top: 16px;
  border-top: 2px solid var(--vp-c-text-1);
}

.step-number {
  display: block;
  font-family: var(--crc-font-display);
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
  color: var(--vp-c-text-1);
}

.step-title {
  margin: 12px 0 0;
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.step-body {
  margin: 8px 0 0;
  font-size: 0.9375rem;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.step-link {
  display: inline-block;
  margin-top: 12px;
  font-weight: 700;
}

.text-link {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.notes {
  padding: 56px 0 96px;
}

.note {
  max-width: 46em;
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.9;
  color: var(--vp-c-text-2);
}

.note + .note {
  margin-top: 8px;
}
</style>
