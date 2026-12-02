<script setup lang="ts">
import { withBase } from 'vitepress'
import { plugins } from '../plugins'

type SetupStep = {
  title: string
  body: string
  linkText: string
  link: string
}

const steps: SetupStep[] = [
  {
    title: 'BepInEx を入れる',
    body: 'BepInEx 5.4.21（x64）をゲームフォルダに展開し、BepInEx.cfg を 1 か所書き換えます。',
    linkText: 'BepInEx の導入',
    link: '/guide/bepinex',
  },
  {
    title: 'プラグインを展開する',
    body: '使いたいプラグインの zip を、ゲームを終了した状態でゲームフォルダに展開します。',
    linkText: 'プラグインの導入・更新・削除',
    link: '/guide/install-plugin',
  },
  {
    title: 'キーで開く',
    body: 'ゲームを起動し、Alt とプラグインのキーを押します。設定ウィンドウが開けば導入できています。',
    linkText: '開かないとき',
    link: '/guide/troubleshooting',
  },
]
</script>

<template>
  <div class="home">
    <section class="hero">
      <div class="inner">
        <h1 class="title">
          <span class="title-line">カスタムロマンスシティ3D3 の</span><br />
          <span class="title-line">見た目と視点を変える。</span>
        </h1>
        <p class="lead">
          BepInEx 5 で動く {{ plugins.length }} つのプラグインです。ゲーム中に Alt とキーを押すと、それぞれの設定ウィンドウが開きます。
        </p>

        <div class="keys">
          <div class="alt" aria-hidden="true">
            <span class="keycap keycap-mod">Alt</span>
            <span class="plus">+</span>
          </div>
          <ul class="plugin-list" aria-label="プラグイン">
            <li v-for="(plugin, i) in plugins" :key="plugin.key">
              <a class="plugin-link" :href="withBase(plugin.link)">
                <span class="keycap" :style="{ '--tap-order': i + 1 }" aria-hidden="true">{{ plugin.key }}</span>
                <span class="plugin-name"><span v-for="part in plugin.nameParts" :key="part" class="plugin-name-part">{{ part }}</span></span>
                <span class="visually-hidden">開閉キー Alt+{{ plugin.key }}</span>
                <span class="plugin-what">{{ plugin.what }}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="setup">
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
@property --key-press {
  syntax: '<length>';
  inherits: false;
  initial-value: 0px;
}

.home {
  --home-wash: #eeecfb;
  --home-ink: #221f4b;
  --home-ink-soft: #55527e;
  --key-top: #ffffff;
  --key-side: #b3a9f2;
  --key-line: #221f4b;
  --key-legend: #221f4b;
  --key-hot-top: #ff7fab;
  --key-hot-side: #d9437f;

  --home-font-text: 'Zen Kaku Gothic New', 'Hiragino Sans', 'Yu Gothic UI', 'Meiryo', sans-serif;
  --home-font-display: 'Unbounded', 'Zen Kaku Gothic New', sans-serif;
  --home-max-width: 1152px;
  --home-gutter: 24px;

  --key-size: 72px;
  --key-radius: 14px;
  --key-depth: 8px;
  --key-legend-size: 1.875rem;
  --key-mod-legend-size: 1.125rem;
  --key-mod-width: calc(var(--key-size) * 1.4);
  --key-line-width: 2px;
  --key-press-down: 6px;
  --key-speed: 90ms;
  --tap-duration: 280ms;
  --tap-start: 250ms;
  --tap-step: 70ms;

  font-family: var(--home-font-text);
  font-feature-settings: 'palt';
  word-break: auto-phrase;
  line-break: strict;
}

.dark .home {
  --home-wash: #19182f;
  --home-ink: #f1efff;
  --home-ink-soft: #b9b5dd;
  --key-top: #f6f4ff;
  --key-side: #8c82de;
  --key-line: #0c0b1c;
}

@media (min-width: 960px) {
  .home {
    --home-gutter: 48px;
  }
}

@media (min-width: 1080px) {
  .home {
    --key-size: 96px;
    --key-radius: 18px;
    --key-depth: 10px;
    --key-legend-size: 2.5rem;
    --key-mod-legend-size: 1.5rem;
  }
}

.inner {
  max-width: calc(var(--home-max-width) + 2 * var(--home-gutter));
  margin: 0 auto;
  padding: 0 var(--home-gutter);
}

.hero {
  padding: 56px 0 72px;
  background-color: var(--home-wash);
}

@media (min-width: 960px) {
  .hero {
    padding: 88px 0 96px;
  }
}

.title {
  margin: 0;
  font-family: var(--home-font-text);
  font-size: clamp(1.9rem, 4.6vw + 0.5rem, 3.75rem);
  font-weight: 900;
  line-height: 1.25;
  color: var(--home-ink);
}

.title-line {
  display: inline-block;
}

.lead {
  max-width: 36em;
  margin: 24px 0 0;
  font-size: 1.0625rem;
  font-weight: 500;
  line-height: 1.9;
  color: var(--home-ink-soft);
}

.keys {
  display: grid;
  gap: 24px;
  max-width: 640px;
  margin-top: 56px;
}

.alt {
  display: flex;
  align-items: center;
  gap: 16px;
  align-self: start;
}

.plus {
  font-family: var(--home-font-display);
  font-size: 1.75rem;
  font-weight: 500;
  line-height: 1;
  color: var(--home-ink-soft);
}

.plugin-list {
  display: grid;
  gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.plugin-link {
  position: relative;
  display: grid;
  grid-template-columns: var(--key-size) minmax(0, 1fr);
  column-gap: 20px;
  align-content: start;
  border-radius: 12px;
  color: inherit;
  text-decoration: none;
}

.plugin-link:focus-visible {
  outline: 3px solid var(--home-ink);
  outline-offset: 6px;
}

.plugin-link .keycap {
  grid-row: 1 / span 2;
}

.plugin-name {
  grid-column: 2;
  font-family: var(--home-font-display);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--home-ink);
}

.plugin-name-part {
  display: inline-block;
}

.plugin-link:hover .plugin-name,
.plugin-link:focus-visible .plugin-name {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.plugin-what {
  grid-column: 2;
  margin-top: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.75;
  color: var(--home-ink-soft);
  text-wrap: balance;
}

@media (min-width: 1080px) {
  .keys {
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 28px;
    max-width: none;
  }

  .plugin-list {
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    column-gap: 28px;
  }

  .plugin-link {
    grid-template-columns: minmax(0, 1fr);
  }

  .plugin-link .keycap {
    grid-row: auto;
  }

  .plugin-name,
  .plugin-what {
    grid-column: auto;
  }

  .plugin-name {
    margin-top: 14px;
    font-size: 1.125rem;
  }

  .plugin-name-part {
    display: block;
  }
}

.keycap {
  --key-press: 0px;
  --cap-top: var(--key-top);
  --cap-side: var(--key-side);

  display: grid;
  place-items: center;
  width: var(--key-size);
  height: var(--key-size);
  margin-bottom: var(--key-depth);
  border: var(--key-line-width) solid var(--key-line);
  border-radius: var(--key-radius);
  background-color: var(--cap-top);
  box-shadow:
    0 calc(var(--key-depth) - var(--key-press)) 0 calc(-1 * var(--key-line-width)) var(--cap-side),
    0 calc(var(--key-depth) - var(--key-press)) 0 0 var(--key-line);
  transform: translateY(var(--key-press));
  font-family: var(--home-font-display);
  font-size: var(--key-legend-size);
  font-weight: 700;
  line-height: 1;
  color: var(--key-legend);
}

.keycap-mod {
  width: var(--key-mod-width);
  font-size: var(--key-mod-legend-size);
}

.keycap-mod,
.plugin-link:hover .keycap,
.plugin-link:focus-visible .keycap,
.plugin-link:active .keycap {
  --cap-top: var(--key-hot-top);
  --cap-side: var(--key-hot-side);
}

.plugin-link:hover .keycap,
.plugin-link:focus-visible .keycap {
  --key-press: var(--key-press-down);
}

.plugin-link:active .keycap {
  --key-press: var(--key-depth);
}

@media (prefers-reduced-motion: no-preference) {
  .keycap {
    transition:
      transform var(--key-speed) ease-out,
      box-shadow var(--key-speed) ease-out,
      background-color var(--key-speed) ease-out;
    animation: key-tap var(--tap-duration) ease-in-out calc(var(--tap-start) + var(--tap-order, 0) * var(--tap-step));
  }
}

@keyframes key-tap {
  40% {
    --key-press: var(--key-press-down);
  }
}

.setup {
  padding-top: 72px;
}

.setup-title {
  margin: 0;
  font-family: var(--home-font-text);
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
  font-family: var(--home-font-display);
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
