<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const message = 'BepInEx を入れて、使いたいプラグインをゲームフォルダに展開するだけ。どこから読めばいいか迷ったら、上の選択肢から選んでください。'

const choices = [
  { text: 'BepInEx の導入から始める', link: '/guide/bepinex' },
  { text: 'BepInEx はもう入っている', link: '/guide/install-plugin' },
  { text: 'うまく動かない', link: '/guide/troubleshooting' },
]

const plugins = [
  { name: 'AdvWindowCustom', link: '/plugins/adv-window-custom', key: 'Alt+N', what: 'ADV のメッセージウィンドウと選択肢を、ノベルゲーム風の見た目にする' },
  { name: 'FieldTweaks', link: '/plugins/field-tweaks', key: 'Alt+F', what: '地面を高解像度のテクスチャにし、壁の影の縞と朝夕の空の緑を消し、海に波を重ねる' },
  { name: 'FirstPerson', link: '/plugins/first-person', key: 'Alt+T', what: 'ADV とフィールドを主人公の目線で見る' },
  { name: 'MToonMaid', link: '/plugins/mtoon-maid', key: 'Alt+M', what: 'キャラのトゥーンシェーダーを MToon にして、影・リム・輪郭線・瞳を調整する' },
  { name: 'PostEffects', link: '/plugins/post-effects', key: 'Alt+P', what: '40 種類以上のポストエフェクトを掛け、プリセットに保存する' },
]

const steps = [
  { text: 'BepInEx 5.4.21 をゲームフォルダに展開し、BepInEx.cfg を 1 行書き換える', link: '/guide/bepinex' },
  { text: 'プラグインの zip をゲームフォルダに展開する', link: '/guide/install-plugin' },
  { text: 'ゲームを起動し、開閉キーで設定ウィンドウを開く', link: '/guide/install-plugin' },
]

const shown = ref(message)
const typing = ref(false)

onMounted(() => {
  // 文字送りを SSR の段階から始めることはしない。検索エンジンと JS 無しの閲覧で台詞が欠ける
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  typing.value = true
  shown.value = ''
  let i = 0
  const timer = window.setInterval(() => {
    i += 1
    shown.value = message.slice(0, i)
    if (i >= message.length) {
      window.clearInterval(timer)
      typing.value = false
    }
  }, 28)
})
</script>

<template>
  <div class="home">
    <section class="scene" aria-label="はじめに">
      <div class="sky" aria-hidden="true">
        <div class="sun" />
        <div class="sea" />
      </div>

      <nav class="choices" aria-label="どこから読むか">
        <a
          v-for="(c, i) in choices"
          :key="c.link + c.text"
          class="choice"
          :style="{ animationDelay: `${0.25 + i * 0.08}s` }"
          :href="withBase(c.link)"
        >{{ c.text }}</a>
      </nav>

      <div class="band">
        <div class="band-inner">
          <h1 class="name">CRC3D3 Plugins</h1>
          <p class="message" :aria-label="message">
            <span aria-hidden="true">{{ shown }}</span><span v-if="typing" class="caret" aria-hidden="true" />
          </p>
          <p class="subject">カスタムロマンスシティ3D3 向け BepInEx プラグイン</p>
        </div>
      </div>
    </section>

    <section class="body">
      <h2>プラグイン</h2>
      <ul class="plugins">
        <li v-for="p in plugins" :key="p.name">
          <a :href="withBase(p.link)" class="plugin">
            <span class="plugin-name">{{ p.name }}</span>
            <span class="plugin-what">{{ p.what }}</span>
            <kbd class="plugin-key" :title="`${p.name} の設定ウィンドウを開くキー`">{{ p.key }}</kbd>
          </a>
        </li>
      </ul>
      <p class="note">右端のキーで、ゲーム中に設定ウィンドウを開きます。キーはプラグインごとの設定ファイルで変えられます。</p>

      <h2>導入の流れ</h2>
      <ol class="steps">
        <li v-for="s in steps" :key="s.text">
          <a :href="withBase(s.link)">{{ s.text }}</a>
        </li>
      </ol>

      <p class="terms">
        MOD は KISS のサポート対象外です。利用は「カスタムロマンスシティ3D3」などの対象製品を購入した方に限られます。
        <a :href="withBase('/terms')">規約・ライセンス</a>
      </p>
    </section>
  </div>
</template>

<style scoped>
.home {
  --sky-top: #8c9ed9;
  --sky-horizon: #f2ccb3;
  --sea-near: #2f4f96;
  --sea-far: #6d8ccc;
  --ink: #281914;
  --choice-hover: #ffb8cc;
  --jp: 'Noto Sans JP', 'Source Han Sans JP', 'Hiragino Sans', 'Yu Gothic UI', sans-serif;
}

.scene {
  position: relative;
  height: calc(100svh - var(--vp-nav-height));
  min-height: 560px;
  max-height: 900px;
  overflow: hidden;
  font-family: var(--jp);
}

.sky {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, var(--sky-top) 0%, #b7b3d4 38%, var(--sky-horizon) 62%);
}

.sun {
  position: absolute;
  left: 68%;
  top: 54%;
  width: 22vmin;
  height: 22vmin;
  border-radius: 50%;
  background: radial-gradient(circle, #fff6e8 0%, #ffd9b8 45%, rgba(255, 217, 184, 0) 70%);
  transform: translate(-50%, -50%);
}

.sea {
  position: absolute;
  left: 0;
  right: 0;
  top: 62%;
  bottom: 0;
  background:
    repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.07) 0 1px, transparent 1px 14px),
    linear-gradient(to bottom, var(--sea-far), var(--sea-near));
}

.choices {
  position: absolute;
  left: 50%;
  top: 38%;
  transform: translate(-50%, -50%);
  width: min(46.875vw, 640px);
  min-width: min(92vw, 360px);
  display: flex;
  flex-direction: column;
  gap: 14px;
  z-index: 2;
}

.choice {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 8px 24px;
  color: #fff;
  font-size: clamp(16px, 1.6vw, 21px);
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none;
  text-shadow:
    0 0 2px var(--ink), 0 0 2px var(--ink), 0 0 3px var(--ink),
    1.5px 1.5px 0 var(--ink);
  background: linear-gradient(to right,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.4) 35%,
    rgba(255, 255, 255, 0.4) 65%,
    rgba(255, 255, 255, 0) 100%);
  animation: slide-in 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.choice:hover,
.choice:focus-visible {
  color: var(--choice-hover);
}

.choice:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

@keyframes slide-in {
  from { opacity: 0; transform: translateX(40px); }
  to { opacity: 1; transform: none; }
}

.band {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: max(34%, 220px);
  background: linear-gradient(to bottom,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.55) 30%,
    rgba(255, 255, 255, 0.55) 100%);
  z-index: 1;
}

.band-inner {
  position: absolute;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  width: min(62.5vw, 900px);
  min-width: min(92vw, 360px);
}

.name {
  margin: 0 0 10px -0.6em;
  font-size: clamp(30px, 3.4vw, 46px);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: 0.02em;
  border: 0;
  padding: 0;
  background: linear-gradient(to bottom, #fff 0%, #fff 30%, #e58fb0 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-stroke: 0;
  filter:
    drop-shadow(0 0 1.5px #3a1424) drop-shadow(0 0 1.5px #3a1424)
    drop-shadow(3px 3px 0 rgba(58, 20, 36, 0.8));
}

.message {
  margin: 0;
  min-height: 3.4em;
  max-width: 40em;
  color: #fff;
  font-size: clamp(16px, 1.75vw, 24px);
  font-weight: 700;
  line-height: 1.55;
  text-shadow:
    0 0 2px var(--ink), 0 0 2px var(--ink), 0 0 3px var(--ink),
    1.5px 1.5px 0 var(--ink);
}

.caret {
  display: inline-block;
  width: 0.5em;
  height: 0.5em;
  margin-left: 0.2em;
  background: #fff;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  animation: blink 0.9s steps(2) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

.subject {
  margin: 12px 0 0;
  color: var(--ink);
  font-size: 13px;
  font-weight: 500;
  opacity: 0.75;
}

.body {
  max-width: 880px;
  margin: 0 auto;
  padding: 56px 24px 96px;
}

.body h2 {
  margin: 48px 0 16px;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.body h2:first-child {
  margin-top: 0;
}

.plugins {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--vp-c-divider);
}

.plugin {
  display: grid;
  grid-template-columns: 11.5em 1fr auto;
  align-items: baseline;
  gap: 4px 20px;
  padding: 16px 4px;
  border-bottom: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.plugin:hover .plugin-name,
.plugin:focus-visible .plugin-name {
  color: var(--vp-c-brand-1);
}

.plugin:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -2px;
}

.plugin-name {
  font-size: 17px;
  font-weight: 700;
}

.plugin-what {
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.plugin-key {
  padding: 2px 8px;
  border: 1px solid var(--vp-c-divider);
  border-bottom-width: 2px;
  border-radius: 5px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.note {
  margin: 12px 0 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.steps {
  margin: 0;
  padding-left: 1.4em;
  list-style: decimal;
  line-height: 2;
}

.steps a {
  color: var(--vp-c-brand-1);
  text-underline-offset: 3px;
}

.terms {
  margin-top: 56px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.7;
}

.terms a {
  color: var(--vp-c-brand-1);
}

@media (max-width: 640px) {
  .plugin {
    grid-template-columns: 1fr auto;
  }
  .plugin-what {
    grid-column: 1 / -1;
    grid-row: 2;
  }
  .choices {
    top: 34%;
  }
  .band-inner {
    width: auto;
    min-width: 0;
    left: 20px;
    right: 20px;
    transform: none;
  }
  .name {
    margin-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .choice,
  .caret {
    animation: none;
  }
}
</style>
