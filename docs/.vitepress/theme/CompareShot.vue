<script setup lang="ts">
import { ref } from 'vue'

/**
 * オフの画像を指定すると境界を左右に動かして比較できる。
 * 画像は 16:9（1600×900）を前提に枠を作る。色と書体はサイト共通の `--crc-` 変数（tokens.css）を使う。
 */
const props = defineProps<{
  /** プラグインがオフの画像の URL（base 適用済み） */
  off?: string
  /** プラグインがオンの画像の URL（base 適用済み） */
  on: string
  alt: string
  /** 境界の操作を読み上げるときのプラグイン名 */
  label: string
  /** ページの先頭に置く 1 件だけ true。遅延読み込みをやめ、境界を一度揺らして動かせることを伝える */
  eager?: boolean
}>()

const pos = ref(50)

// 揺らす演出を操作が始まっても続ける案は採らない。animation の値はインラインの --pos より優先され、境界が指から離れる
const hinting = ref(props.eager && !!props.off)

const arrowStep = 5
const arrowDirection: Record<string, number> = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }

// 矢印キーを input の step に任せる案は採らない。step はドラッグを滑らかにする 0.1 なので、端まで 500 回押すことになる
function onKeydown(event: KeyboardEvent) {
  hinting.value = false
  const direction = arrowDirection[event.key]
  if (direction === undefined) return
  event.preventDefault()
  pos.value = Math.min(100, Math.max(0, pos.value + direction * arrowStep))
}
</script>

<template>
  <div class="compare" :class="{ 'compare-hint': hinting }" :style="{ '--pos': pos + '%' }">
    <img
      class="shot"
      :src="on"
      :alt="alt"
      width="1600"
      height="900"
      draggable="false"
      :loading="eager ? undefined : 'lazy'"
      :decoding="eager ? undefined : 'async'"
    />
    <template v-if="off">
      <img
        class="shot shot-off"
        :src="off"
        alt=""
        width="1600"
        height="900"
        draggable="false"
        :loading="eager ? undefined : 'lazy'"
        :decoding="eager ? undefined : 'async'"
      />
      <span class="tag tag-off" aria-hidden="true">オフ</span>
      <span class="tag tag-on" aria-hidden="true">オン</span>
      <span class="divider" aria-hidden="true"><span class="grip"></span></span>
      <input
        v-model.number="pos"
        class="range"
        type="range"
        min="0"
        max="100"
        step="0.1"
        :aria-label="`${label} のオフとオンの境界`"
        @pointerdown="hinting = false"
        @keydown="onKeydown"
      />
    </template>
  </div>
</template>

<style scoped>
@property --pos {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 50%;
}

.compare {
  --compare-white: #ffffff;
  --compare-line-width: 2px;
  --compare-radius: 14px;
  --compare-depth: 8px;
  --compare-tag-inset: 12px;
  --grip-size: 40px;
  --grip-arrow: 6px;

  container-type: inline-size;
  position: relative;
  aspect-ratio: 16 / 9;
  margin-bottom: var(--compare-depth);
  overflow: hidden;
  border: var(--compare-line-width) solid var(--crc-key-line);
  border-radius: var(--compare-radius);
  background-color: var(--crc-key-side);
  box-shadow:
    0 var(--compare-depth) 0 calc(-1 * var(--compare-line-width)) var(--crc-key-side),
    0 var(--compare-depth) 0 0 var(--crc-key-line);
  user-select: none;
}

@media (min-width: 820px) {
  .compare {
    --compare-radius: 18px;
  }
}

.compare:has(.range:focus-visible) {
  outline: 3px solid var(--crc-ink);
  outline-offset: 4px;
}

.shot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  color: var(--crc-ink);
}

.shot-off {
  clip-path: inset(0 calc(100% - var(--pos)) 0 0);
}

.tag {
  position: absolute;
  bottom: var(--compare-tag-inset);
  padding: 2px 8px;
  border-radius: 6px;
  background-color: var(--crc-tag-bg);
  font-family: var(--crc-font-text);
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1.5;
  color: var(--compare-white);
}

.tag-off {
  left: var(--compare-tag-inset);
}

.tag-on {
  right: var(--compare-tag-inset);
}

.divider {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--pos);
  width: var(--compare-line-width);
  transform: translateX(-50%);
  background-color: var(--compare-white);
  box-shadow:
    -1px 0 0 var(--crc-key-line),
    1px 0 0 var(--crc-key-line);
  pointer-events: none;
}

.grip {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--grip-arrow);
  box-sizing: border-box;
  width: var(--grip-size);
  height: var(--grip-size);
  border: var(--compare-line-width) solid var(--crc-key-line);
  border-radius: 50%;
  background-color: var(--compare-white);
  transform: translate(-50%, -50%);
}

.grip::before,
.grip::after {
  content: '';
  border-block: var(--grip-arrow) solid transparent;
}

.grip::before {
  border-right: var(--grip-arrow) solid var(--crc-tag-bg);
}

.grip::after {
  border-left: var(--grip-arrow) solid var(--crc-tag-bg);
}

/* 入力を枠と同じ幅にする案は採らない。つまみの幅の半分だけ値が端で詰まり、境界がカーソルからずれる */
.range {
  position: absolute;
  top: 0;
  left: calc(var(--grip-size) / -2);
  width: calc(100% + var(--grip-size));
  height: 100%;
  margin: 0;
  opacity: 0;
  appearance: none;
  background: transparent;
  cursor: ew-resize;
  touch-action: pan-y;
}

.range::-webkit-slider-runnable-track {
  height: 100%;
}

/* つまみを小さくする案は採らない。iOS の Safari はつまみに触れないと動かせない */
.range::-webkit-slider-thumb {
  width: var(--grip-size);
  height: calc(100cqw * 9 / 16);
  appearance: none;
}

.range::-moz-range-track {
  height: 100%;
}

.range::-moz-range-thumb {
  width: var(--grip-size);
  height: calc(100cqw * 9 / 16);
  border: 0;
  border-radius: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .compare-hint {
    animation: compare-hint 700ms ease-in-out 400ms;
  }
}

@keyframes compare-hint {
  50% {
    --pos: 60%;
  }
}
</style>
