#!/usr/bin/env node
/**
 * 构建产物校验：在 `pnpm run generate` 之后跑，任一项不过就不部署。
 * 查的是 .output/public 里的真东西，不是源码——源码看着对、渲染出来缺一段才是要防的情况。
 *
 *   node scripts/verify-site.mjs
 *
 * 1. sitemap.xml 里每个 <loc> 都有对应的 index.html，且没有 sitemap 之外的指南页
 * 2. 每篇指南中英两版都在 sitemap 里、都有页面、页面里有它的标题、JSON-LD 的日期等于它自己的 updated
 * 3. 中英两份语言文件的叶子键集合完全一致
 * 4. 枢纽页里每个分类标题、每篇卡片的「适合」都真的渲染出来了，且分类在 GUIDE_CATEGORIES 里
 * 5. /try 的规格表、对比表、排错清单、FAQ 与首页 FAQ 的每一句都在产物 HTML 里（模板是 v-for，漏一条不报错）
 * 6. 每个页面的 JSON-LD 都能解析：非首页恰好一段 BreadcrumbList（层级连续、地址是带尾斜杠的本站绝对地址、
 *    末级就是本页），文章页/首页/试用页各有一段 FAQPage 且问数与语言文件一致
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, '.output/public')
const SITE = 'https://vvscribe.com'

const failures = []
const fail = (msg) => failures.push(msg)

function leafPaths(obj, prefix = '', out = []) {
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === 'object' && !Array.isArray(v)) leafPaths(v, p, out)
    else out.push(p)
  }
  return out
}

function builtFileFor(loc) {
  const url = new URL(loc)
  const rel = url.pathname.replace(/^\/+|\/+$/g, '')
  return rel ? path.join(OUT, rel, 'index.html') : path.join(OUT, 'index.html')
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

if (!fs.existsSync(OUT)) {
  console.error('找不到 .output/public：先跑 pnpm run generate')
  process.exit(1)
}

const sitemap = fs.readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8')
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
for (const loc of locs) {
  if (!loc.startsWith(SITE)) {
    fail(`sitemap 里有非本站地址：${loc}`)
    continue
  }
  // canonical、hreflang、面包屑一律带尾斜杠，sitemap 不能单独用一种写法
  if (!loc.endsWith('/')) fail(`sitemap 里的地址没有尾斜杠：${loc}`)
  const file = builtFileFor(loc)
  if (!fs.existsSync(file)) fail(`sitemap 里的 ${loc} 没有对应的 index.html`)
}

const guidesTs = fs.readFileSync(path.join(ROOT, 'app/utils/guides.ts'), 'utf8')
const guides = []
for (const line of guidesTs.split('\n')) {
  if (!line.includes('slug:')) continue
  const slug = line.match(/slug:\s*'([^']+)'/)?.[1]
  const key = line.match(/key:\s*'([^']+)'/)?.[1]
  const category = line.match(/category:\s*'([^']+)'/)?.[1]
  const updated = line.match(/updated:\s*'([^']+)'/)?.[1]
  if (!slug || !key || !category || !updated) {
    fail(`guides.ts 这一行缺 slug/key/category/updated：${line.trim()}`)
    continue
  }
  guides.push({ slug, key, category, updated })
}
if (!guides.length) fail('guides.ts 里没解析出任何指南条目')

const locales = {}
for (const lang of ['zh', 'en']) {
  locales[lang] = JSON.parse(fs.readFileSync(path.join(ROOT, `app/i18n/locales/${lang}.json`), 'utf8'))
}
const leafSets = { zh: new Set(leafPaths(locales.zh)), en: new Set(leafPaths(locales.en)) }
for (const p of leafSets.zh) if (!leafSets.en.has(p)) fail(`en.json 缺键：${p}`)
for (const p of leafSets.en) if (!leafSets.zh.has(p)) fail(`zh.json 缺键：${p}`)

const guideSlugs = new Set(guides.map((g) => g.slug))
for (const loc of locs) {
  const m = loc.match(/^(?:https:\/\/vvscribe\.com)?(?:\/en)?\/guides\/([^/]+)\/?$/)
  if (m && !guideSlugs.has(m[1])) fail(`sitemap 里的指南 ${m[1]} 不在 guides.ts 的清单里`)
}

for (const g of guides) {
  for (const [lang, prefix] of [['zh', `${SITE}/guides/${g.slug}/`], ['en', `${SITE}/en/guides/${g.slug}/`]]) {
    if (!locs.includes(prefix)) fail(`${g.slug} 的 ${lang} 版不在 sitemap 里`)
    const file = builtFileFor(prefix)
    if (!fs.existsSync(file)) {
      fail(`${g.slug} 的 ${lang} 版没有生成页面（${path.relative(ROOT, file)}）`)
      continue
    }
    const html = fs.readFileSync(file, 'utf8')
    const title = locales[lang].guides?.[g.key]?.title
    if (typeof title !== 'string' || !title.trim()) {
      fail(`${g.slug} 的 ${lang} 版在 ${lang}.json 里没有 guides.${g.key}.title`)
    } else if (!html.includes(title) && !html.includes(escapeHtml(title))) {
      fail(`${g.slug} 的 ${lang} 版页面里找不到标题「${title}」`)
    }
    if (!html.includes(`"datePublished":"${g.updated}"`)) {
      fail(`${g.slug} 的 ${lang} 版 JSON-LD 的 datePublished 不是 ${g.updated}`)
    }
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)
    if (!h1) fail(`${g.slug} 的 ${lang} 版没有 <h1>`)
    else {
      const text = h1[1].replace(/<[^>]+>/g, '').trim()
      if (!text) fail(`${g.slug} 的 ${lang} 版 <h1> 是空的`)
      else if (/^[a-z][a-zA-Z0-9]*(\.[a-zA-Z0-9]+)+$/.test(text)) fail(`${g.slug} 的 ${lang} 版 <h1> 渲染成了键路径：${text}`)
    }
  }
}

// 枢纽页按分类分组、卡片带「适合」那行：这两处只有渲染出来才算数
const catList = [...(guidesTs.match(/export const GUIDE_CATEGORIES = \[([\s\S]*?)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1])
for (const [lang, rel] of [['zh', 'guides/index.html'], ['en', 'en/guides/index.html']]) {
  const file = path.join(OUT, rel)
  if (!fs.existsSync(file)) {
    fail(`${lang} 版枢纽页没有生成页面（${rel}）`)
    continue
  }
  const html = fs.readFileSync(file, 'utf8')
  const rendered = (text) => html.includes(text) || html.includes(escapeHtml(text))
  for (const cat of new Set(guides.map((g) => g.category))) {
    if (!catList.includes(cat)) fail(`分类 ${cat} 不在 guides.ts 的 GUIDE_CATEGORIES 里，枢纽页不会显示这一组`)
    for (const field of ['title', 'desc']) {
      const text = locales[lang].guides?.cats?.[cat]?.[field]
      if (typeof text !== 'string' || !text.trim()) fail(`${lang} 版缺 guides.cats.${cat}.${field}`)
      else if (!rendered(text)) fail(`${lang} 版枢纽页里找不到分类「${text}」`)
    }
  }
  for (const g of guides) {
    const fit = locales[lang].guides?.[g.key]?.fit
    if (typeof fit !== 'string' || !fit.trim()) fail(`${lang} 版缺 guides.${g.key}.fit（枢纽页卡片要用）`)
    else if (!rendered(fit)) fail(`${lang} 版枢纽页里找不到 ${g.slug} 的「适合」那行`)
  }
}

// /try 与首页的正文段落：模板里是 v-for，漏一条不会报错，所以逐句在产物 HTML 里找
function leafStrings(obj, prefix = '', out = []) {
  for (const [k, v] of Object.entries(obj ?? {})) {
    const p = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === 'object' && !Array.isArray(v)) leafStrings(v, p, out)
    else if (typeof v === 'string') out.push([p, v])
  }
  return out
}

const bodyText = (lang, ns) => {
  const root = locales[lang][ns]
  if (!root) return []
  const wanted = ns === 'try'
    ? /^(specTitle|specLead|specRtfNote|diffTitle|diffLead|diffTh(Item|Demo|Desktop)|fixTitle|fixLead|faqTitle)$|^(spec|specLabel)\.|^diff\.[a-z][a-zA-Z0-9]*\.(label|web|app)$|^fix\.[a-z][a-zA-Z0-9]*\.(title|text)$|^faq\.[a-z][a-zA-Z0-9]*\.(q|a)$/
    : /^(title|desc)$|^items\.[a-z][a-zA-Z0-9]*\.(q|a)$/
  return leafStrings(root).filter(([p]) => wanted.test(p))
}

for (const [lang, rel, ns] of [
  ['zh', 'try/index.html', 'try'],
  ['en', 'en/try/index.html', 'try'],
  ['zh', 'index.html', 'faq'],
  ['en', 'en/index.html', 'faq'],
]) {
  const file = path.join(OUT, rel)
  if (!fs.existsSync(file)) {
    fail(`${lang} 版 ${rel} 没有生成页面`)
    continue
  }
  const html = fs.readFileSync(file, 'utf8')
  const rendered = (text) => html.includes(text) || html.includes(escapeHtml(text))
  for (const [p, text] of bodyText(lang, ns)) {
    if (!text.trim()) fail(`${lang} 版 ${ns}.${p} 是空的`)
    else if (!rendered(text)) fail(`${lang} 版 ${rel} 里找不到 ${ns}.${p}「${text.slice(0, 24)}…」`)
  }
}

// 结构化数据：JSON-LD 是拼字符串进 <script> 的，语法坏了浏览器不报错、收录时才看不见
function ldBlocks(html) {
  const out = []
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      out.push(JSON.parse(m[1]))
    } catch (e) {
      fail(`一段 JSON-LD 解析失败：${e.message}（${m[1].slice(0, 80)}…）`)
    }
  }
  return out
}

const byType = (blocks, type) => blocks.filter((b) => b['@type'] === type)

for (const loc of locs) {
  const file = builtFileFor(loc)
  if (!fs.existsSync(file)) continue
  const blocks = ldBlocks(fs.readFileSync(file, 'utf8'))
  const crumbs = byType(blocks, 'BreadcrumbList')
  const isHome = loc === `${SITE}/` || loc === `${SITE}/en/`
  if (isHome) continue
  if (crumbs.length !== 1) {
    fail(`${loc} 上有 ${crumbs.length} 段 BreadcrumbList（应为 1 段）`)
    continue
  }
  const items = crumbs[0].itemListElement ?? []
  if (items.length < 2) fail(`${loc} 的面包屑只有 ${items.length} 级`)
  items.forEach((el, i) => {
    if (el.position !== i + 1) fail(`${loc} 面包屑第 ${i + 1} 级 position 是 ${el.position}`)
    if (typeof el.name !== 'string' || !el.name.trim()) fail(`${loc} 面包屑第 ${i + 1} 级没有名字`)
    if (typeof el.item !== 'string' || !el.item.startsWith(`${SITE}/`)) fail(`${loc} 面包屑第 ${i + 1} 级不是本站绝对地址：${el.item}`)
    else if (!el.item.endsWith('/') || el.item.slice(SITE.length).includes('//')) fail(`${loc} 面包屑第 ${i + 1} 级地址斜杠不对（canonical 用带尾斜杠形式）：${el.item}`)
  })
  if (items.length && !items.at(-1).item.startsWith(loc.replace(/\/+$/, ''))) {
    fail(`${loc} 的面包屑最后一级不是本页地址：${items.at(-1).item}`)
  }
}

for (const g of guides) {
  for (const [lang, prefix] of [['zh', `${SITE}/guides/${g.slug}/`], ['en', `${SITE}/en/guides/${g.slug}/`]]) {
    const file = builtFileFor(prefix)
    if (!fs.existsSync(file)) continue
    const blocks = ldBlocks(fs.readFileSync(file, 'utf8'))
    const faqCount = Object.keys(locales[lang].guides?.[g.key]?.faq ?? {}).length
    const faq = byType(blocks, 'FAQPage')
    if (faq.length !== 1) fail(`${prefix} 上有 ${faq.length} 段 FAQPage（应为 1 段）`)
    else if ((faq[0].mainEntity ?? []).length !== faqCount) fail(`${prefix} 的 FAQPage 有 ${(faq[0].mainEntity ?? []).length} 问，语言文件里是 ${faqCount} 问`)
  }
}

for (const [loc, expected] of [
  [`${SITE}/`, Object.keys(locales.zh.faq?.items ?? {}).length],
  [`${SITE}/en/`, Object.keys(locales.en.faq?.items ?? {}).length],
  [`${SITE}/try/`, Object.keys(locales.zh.try?.faq ?? {}).length],
  [`${SITE}/en/try/`, Object.keys(locales.en.try?.faq ?? {}).length],
]) {
  const file = builtFileFor(loc)
  if (!fs.existsSync(file)) continue
  const faq = byType(ldBlocks(fs.readFileSync(file, 'utf8')), 'FAQPage')
  if (faq.length !== 1) fail(`${loc} 上有 ${faq.length} 段 FAQPage（应为 1 段）`)
  else if ((faq[0].mainEntity ?? []).length !== expected) fail(`${loc} 的 FAQPage 有 ${(faq[0].mainEntity ?? []).length} 问，语言文件里是 ${expected} 问`)
}

// 文案红线：营销腔的词一旦写进语言包就会跟着页面一起被收录，改回来要等下一版
// 「精准」不在这张表里——它是应用设置页里档位自己的名字（快速/精准），不是形容词
const MARKETING = [
  '量身打造', '直击痛点', '无缝', '轻松', '智能', '强大', '高效', '全面', '一键',
  '无论', '助力', '赋能', '极致', '完美', '一目了然', '有保障', '安心',
  'seamless', 'cutting-edge', 'powerful', 'effortless', 'unleash', 'empower', 'state-of-the-art',
]
// 2026-12-09 用户点名要保留的首页原话，里头带「安心」；只放行这一句，别的位置照旧拦
const MARKETING_ALLOW = ['把差错拦在播出之前，让每一次播出更安心']
const RE_HTML_TAG = /<\/?[\w\s="/.':;#-\/]+>/
const copyFiles = [
  path.join(ROOT, 'app/i18n/locales/zh.json'),
  path.join(ROOT, 'app/i18n/locales/en.json'),
]
const queueDir = path.join(ROOT, 'publish-queue')
if (fs.existsSync(queueDir)) {
  for (const dir of fs.readdirSync(queueDir)) {
    for (const lang of ['zh', 'en']) {
      const f = path.join(queueDir, dir, `${lang}.json`)
      if (fs.existsSync(f)) copyFiles.push(f)
    }
  }
}
for (const f of copyFiles) {
  const raw = fs.readFileSync(f, 'utf8')
  const scannable = MARKETING_ALLOW.reduce((s, allow) => s.split(allow).join(''), raw)
  const hit = MARKETING.filter((w) => scannable.includes(w))
  if (hit.length) fail(`${path.relative(ROOT, f)} 里有营销腔用词：${hit.join('、')}`)
  // 这两条判据抄自工具链本身：RE_HTML_TAG 是 @intlify/message-compiler 里的 detectHtmlTag，
  // 所以「<档位>」这种路径占位符是合法的，「<i>」才是构建期的炸弹；@ 一律算链接消息前缀（站内文案没有一处用到）
  raw.split('\n').forEach((line, i) => {
    const m = line.match(/^\s*"[^"]+"\s*:\s*"(.*)"\s*,?\s*$/)
    if (!m) return
    if (RE_HTML_TAG.test(m[1])) fail(`${path.relative(ROOT, f)} 第 ${i + 1} 行的文案被 vue-i18n 当 HTML，构建会失败：${m[1].slice(0, 50)}`)
    else if (m[1].includes('@')) fail(`${path.relative(ROOT, f)} 第 ${i + 1} 行的文案含 @，vue-i18n 认作链接消息前缀：${m[1].slice(0, 50)}`)
  })
}

// 动效红线：transition-all 会把宽度、位移一起过渡，窄屏上能看到元素滑位；要求写明过渡哪些属性
const styleFiles = []
const walkStyles = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) walkStyles(p)
    else if (/\.(vue|css|ts)$/.test(entry.name)) styleFiles.push(p)
  }
}
walkStyles(path.join(ROOT, 'app'))
if (fs.existsSync(queueDir)) {
  for (const dir of fs.readdirSync(queueDir)) {
    const page = path.join(queueDir, dir, 'page.vue')
    if (fs.existsSync(page)) styleFiles.push(page)
  }
}
for (const f of styleFiles) {
  fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (/transition-all\b|transition:\s*all\b/.test(line)) {
      fail(`${path.relative(ROOT, f)} 第 ${i + 1} 行用了 transition-all：请写明要过渡的属性（transition-[...] 或 transition-colors）`)
    }
  })
}

if (failures.length) {
  console.error(`校验失败，共 ${failures.length} 处：`)
  for (const f of failures) console.error(`  - ${f}`)
  process.exit(1)
}

console.log(`VERIFY OK：${locs.length} 个 URL、${guides.length} 篇指南（中英各一版）、键对齐 zh ${leafSets.zh.size} / en ${leafSets.en.size}`)
