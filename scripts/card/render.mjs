/**
 * card.html を開いて撮り、リンクを貼ったときに出すカード画像を docs/public に書き出す。
 * サイト全体の card.jpg と、プラグインごとの card/<スラッグ>.jpg を作る。
 * 手元の Chrome を使う。画像か書体が読めなかったときは、その 1 枚を書き出さずに終了コード 1 で終わる。
 */
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { pluginCardFile, pluginName, plugins } from '../../docs/.vitepress/plugins.ts'

/** サイト全体のカードに使う比較画像のプラグイン */
const SITE_SHOT = '/plugins/field-tweaks'

const sitePlugin = plugins.find((plugin) => plugin.link === SITE_SHOT)
const cards = [
  { file: 'card.jpg', title: 'CRC3D3 Plugins', shot: sitePlugin.shot },
  ...plugins.map((plugin) => ({ file: pluginCardFile(plugin), title: pluginName(plugin), shot: plugin.shot })),
]

const render = async (browser, card) => {
  const template = new URL('card.html', import.meta.url)
  template.searchParams.set('title', card.title)
  if (card.shot.off) template.searchParams.set('off', card.shot.off)
  template.searchParams.set('on', card.shot.on)
  const output = fileURLToPath(new URL(`../../docs/public/${card.file}`, import.meta.url))

  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  try {
    const failures = []
    page.on('pageerror', (error) => failures.push(error.message))
    page.on('requestfailed', (request) => failures.push(`${request.url()}: ${request.failure()?.errorText}`))
    page.on('response', (response) => {
      if (response.status() >= 400) failures.push(`${response.url()}: HTTP ${response.status()}`)
    })

    await page.goto(template.href, { waitUntil: 'load' })

    // document.fonts.ready だけでは書体の取得に失敗しても resolve し、代わりの書体のまま撮れてしまう
    const problems = await page.evaluate(async () => {
      await document.fonts.ready
      const faces = [...document.fonts]
      const fontProblems = faces.filter((face) => face.status === 'error').map((face) => `書体 ${face.family} ${face.weight}`)
      if (!faces.some((face) => face.status === 'loaded')) fontProblems.push('書体が 1 つも読み込まれていない')
      const imageProblems = await Promise.all(
        [...document.images].map((image) => image.decode().then(() => null, () => `画像 ${image.src || '（src が空）'}`)),
      )
      return [...fontProblems, ...imageProblems.filter(Boolean)]
    })
    failures.push(...problems)
    if (failures.length > 0) throw new Error(`読み込めなかったものがある\n${failures.join('\n')}`)

    mkdirSync(dirname(output), { recursive: true })
    await page.screenshot({ path: output, type: 'jpeg', quality: 90 })
    console.log(`${output} に書き出した（${card.title}）`)
  } finally {
    await page.close()
  }
}

let browser
try {
  // Playwright 同梱の Chromium は初回に数百 MB を落とすので、手元の Chrome を使う
  browser = await chromium.launch({ channel: 'chrome' })
  for (const card of cards) {
    try {
      await render(browser, card)
    } catch (error) {
      console.error(`${card.file} を書き出せなかった: ${error.message}`)
      process.exitCode = 1
    }
  }
} catch (error) {
  console.error(`カード画像を書き出せなかった: ${error.message}`)
  process.exitCode = 1
} finally {
  await browser?.close()
}
