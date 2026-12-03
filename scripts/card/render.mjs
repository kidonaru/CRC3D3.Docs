/**
 * card.html を開いて撮り、リンクを貼ったときに出すカード画像 docs/public/card.jpg を書き出す。
 * 手元の Chrome を使う。画像か書体が読めなかったときは書き出さずに終了コード 1 で止まる。
 */
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

/** カードに使う比較画像のスラッグ（docs/public/home/<スラッグ>-off.webp と -on.webp） */
const SHOT = 'field-tweaks'

const template = new URL('card.html', import.meta.url)
template.searchParams.set('shot', SHOT)
const output = fileURLToPath(new URL('../../docs/public/card.jpg', import.meta.url))

let browser
try {
  // Playwright 同梱の Chromium は採らない。初回に数百 MB を落とすことになり、カード 1 枚のためには重い
  browser = await chromium.launch({ channel: 'chrome' })
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  const failures = []
  page.on('pageerror', (error) => failures.push(error.message))
  page.on('requestfailed', (request) => failures.push(`${request.url()}: ${request.failure()?.errorText}`))
  page.on('response', (response) => {
    if (response.status() >= 400) failures.push(`${response.url()}: HTTP ${response.status()}`)
  })

  await page.goto(template.href, { waitUntil: 'load' })

  // document.fonts.ready だけで待つ案は採らない。書体の取得に失敗しても resolve し、代わりの書体のまま撮れてしまう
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

  await page.screenshot({ path: output, type: 'jpeg', quality: 90 })
  console.log(`${output} に書き出した（${SHOT}）`)
} catch (error) {
  console.error(`カード画像を書き出せなかった: ${error.message}`)
  process.exitCode = 1
} finally {
  await browser?.close()
}
