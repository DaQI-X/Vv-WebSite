#!/usr/bin/env node
/**
 * 发布队列：把 publish-queue/<slug>/ 里已到期的一篇指南落进站点源码。
 *
 * 队列目录里的东西是「已经写好、已经过目、但还没到发布日」的稿件。放进队列＝批准发布，
 * 到期那天由 .github/workflows/publish.yml 在云上调用本脚本应用、构建、校验、部署，
 * 所以作者电脑关着也不影响节奏。应用过的条目会被移出队列，之后再改这篇文章就直接改源码。
 * 改造已发布的指南同样走这个队列：item.json 写 "mode": "update"，到期那天覆盖语言包里对应的叶子、
 * 换掉页面（page.vue 可省略，省略则沿用现有页面）、更新 guides.ts 里那一条的 minutes/icon/updated。
 *
 * 一个条目的四个文件：
 *   item.json  { publishOn, slug, key, metaKey, minutes, icon, category, updated?, related[] }
 *   page.vue   文章页，GuideShell 的 title-key/lead-key 必须是 guides.<key>.title / guides.<key>.lead
 *   zh.json    要并进 app/i18n/locales/zh.json 的片段（guides.<key>.* 与 meta.<metaKey>.*）
 *   en.json    同上，键集合必须与 zh.json 完全一致
 *
 * category 决定这篇文章在枢纽页落到哪一组（guides.cats.<category>），并且必须在双语里都有
 * title/desc；guides.<key>.fit 是卡片上那句「适合谁」，缺了枢纽页就有一段空白。这两条都由界面上的
 * 渲染点反推出来的，不是形式要求：宁可当天不发，也不能发出一张缺字的卡片。
 *
 * 用法：
 *   node scripts/publish-next.mjs                      只报告到期情况，不改任何文件
 *   node scripts/publish-next.mjs --apply              应用全部到期条目（按 publishOn 升序）
 *   node scripts/publish-next.mjs --apply --force      忽略 publishOn，队列里有的全应用
 *   node scripts/publish-next.mjs --apply --date 2026-12-11   把「今天」当成指定日期（补跑/调试）
 *
 * 任何一条校验不过就整体退出、不写任何文件：宁可当天不发，也不能发出一篇缺键或半截的文章。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const QUEUE_DIR = path.join(ROOT, 'publish-queue')
const LOCALES = { zh: 'app/i18n/locales/zh.json', en: 'app/i18n/locales/en.json' }
const GUIDES_TS = 'app/utils/guides.ts'
const NUXT_CONFIG = 'nuxt.config.ts'
const SITEMAP = 'app/public/sitemap.xml'
const SITE = 'https://vvscribe.com'
const TIME_ZONE = 'Asia/Shanghai'

const args = process.argv.slice(2)
const APPLY = args.includes('--apply')
const FORCE = args.includes('--force')
const dateArg = args.includes('--date') ? args[args.indexOf('--date') + 1] : undefined

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const KEY_RE = /^[a-z][a-zA-Z0-9]*$/
// 与 @intlify/message-compiler 的 detectHtmlTag 同一把尺，改文案前先过这一关
const RE_HTML_TAG = /<\/?[\w\s="/.':;#-\/]+>/

function today() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const get = (t) => parts.find((p) => p.type === t).value
  return `${get('year')}-${get('month')}-${get('day')}`
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}

function leafPaths(obj, prefix = '', out = []) {
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === 'object' && !Array.isArray(v)) leafPaths(v, p, out)
    else out.push(p)
  }
  return out
}

function getPath(obj, keyPath) {
  return keyPath.split('.').reduce((acc, k) => (acc && typeof acc === 'object' ? acc[k] : undefined), obj)
}

function setPath(obj, keyPath, value) {
  const keys = keyPath.split('.')
  let node = obj
  for (const k of keys.slice(0, -1)) {
    if (typeof node[k] !== 'object' || node[k] === null) node[k] = {}
    node = node[k]
  }
  node[keys.at(-1)] = value
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** 从 page.vue 里把用到的 i18n 键全挖出来：静态的必须命中叶子，模板串按通配匹配 */
function collectPageKeys(source) {
  const staticKeys = new Set()
  const dynamicPatterns = []
  const prefixes = []
  for (const m of source.matchAll(/(?:title-key|lead-key)="([^"]+)"/g)) staticKeys.add(m[1])
  for (const m of source.matchAll(/prefix="([^"]+)"/g)) prefixes.push(m[1])
  for (const m of source.matchAll(/\bt\(\s*'([^']+)'\s*\)/g)) staticKeys.add(m[1])
  for (const m of source.matchAll(/\bt\(\s*"([^"]+)"\s*\)/g)) staticKeys.add(m[1])
  for (const m of source.matchAll(/\bt\(\s*`([^`]*)`\s*\)/g)) {
    if (m[1].includes('${')) dynamicPatterns.push(m[1])
    else staticKeys.add(m[1])
  }
  const faqIds = []
  for (const m of source.matchAll(/:ids="\[([^\]]*)\]"/g)) {
    for (const id of m[1].matchAll(/'([^']+)'/g)) faqIds.push(id[1])
  }
  return { staticKeys: [...staticKeys], dynamicPatterns, prefixes, faqIds }
}

function patternToRegExp(pattern) {
  const parts = pattern.split(/\$\{[^}]*\}/).map(escapeRe)
  return new RegExp(`^${parts.join('[^.]+')}$`)
}

const errors = []
// 逐条独立校验：一条坏了不能挡住其它条目的检查，否则一次只能看到第一类问题
let itemErrors = []
const fail = (where, msg) => itemErrors.push(`${where}: ${msg}`)

if (!fs.existsSync(QUEUE_DIR)) {
  console.log('队列目录 publish-queue/ 不存在，没有可发布的内容')
  process.exit(0)
}

const todayStr = dateArg ?? today()
if (!DATE_RE.test(todayStr)) {
  console.error(`--date 必须是 YYYY-MM-DD，收到：${todayStr}`)
  process.exit(1)
}

const locales = {}
for (const [lang, rel] of Object.entries(LOCALES)) locales[lang] = readJson(path.join(ROOT, rel))

let guidesTs = fs.readFileSync(path.join(ROOT, GUIDES_TS), 'utf8')
let nuxtConfig = fs.readFileSync(path.join(ROOT, NUXT_CONFIG), 'utf8')
let sitemap = fs.readFileSync(path.join(ROOT, SITEMAP), 'utf8')

const knownSlugs = [...guidesTs.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])
const applied = []
const alreadyApplied = []
const pending = []
const pagesToWrite = []

const itemDirs = fs
  .readdirSync(QUEUE_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort()

for (const dirName of itemDirs) {
  itemErrors = []
  const dir = path.join(QUEUE_DIR, dirName)
  const itemFile = path.join(dir, 'item.json')
  if (!fs.existsSync(itemFile)) {
    fail(dirName, '缺 item.json')
    errors.push(...itemErrors)
    continue
  }
  let item
  try {
    item = readJson(itemFile)
  } catch (e) {
    fail(dirName, `item.json 解析失败：${e.message}`)
    errors.push(...itemErrors)
    continue
  }
  if (item.slug !== dirName) fail(dirName, `目录名与 item.slug 不一致（${item.slug}）`)
  if (item.mode !== undefined && item.mode !== 'update') fail(dirName, `mode 只能是 "update"：${item.mode}`)
  const UPDATE = item.mode === 'update'
  const due = FORCE || (DATE_RE.test(item.publishOn ?? '') && item.publishOn <= todayStr)
  if (!due) {
    pending.push({ dirName, publishOn: item.publishOn })
    continue
  }

  const pageFile = path.join(dir, 'page.vue')
  const patch = {}
  for (const lang of Object.keys(LOCALES)) {
    const f = path.join(dir, `${lang}.json`)
    if (!fs.existsSync(f)) {
      fail(dirName, `缺 ${lang}.json`)
      continue
    }
    try {
      patch[lang] = readJson(f)
    } catch (e) {
      fail(dirName, `${lang}.json 解析失败：${e.message}`)
    }
  }
  const existingPage = path.join(ROOT, 'app/pages/guides', `${item.slug}.vue`)
  if (!UPDATE && !fs.existsSync(pageFile)) fail(dirName, '缺 page.vue')
  if (itemErrors.length) {
    errors.push(...itemErrors)
    continue
  }

  // 幂等：上一次跑已经应用并部署过、只是提交没推上去。移出队列即可，不再改源码。
  if (!UPDATE && knownSlugs.includes(item.slug) && fs.existsSync(existingPage)) {
    alreadyApplied.push(dirName)
    continue
  }
  if (UPDATE && (!knownSlugs.includes(item.slug) || !fs.existsSync(existingPage))) {
    fail(dirName, 'mode=update 指向一篇还不存在的指南（改造对象必须已经发布）')
    errors.push(...itemErrors)
    continue
  }

  if (!SLUG_RE.test(item.slug ?? '')) fail(dirName, `slug 不合法：${item.slug}`)
  if (!KEY_RE.test(item.key ?? '')) fail(dirName, `key 不合法：${item.key}`)
  if (!KEY_RE.test(item.metaKey ?? '')) fail(dirName, `metaKey 不合法：${item.metaKey}`)
  if (!KEY_RE.test(item.category ?? '')) fail(dirName, `category 不合法：${item.category}`)
  else {
    // 新分类得先加进 guides.ts 的 GUIDE_CATEGORIES，否则枢纽页根本不显示这一组，文章发出去也找不到
    const knownCats = [...(guidesTs.match(/export const GUIDE_CATEGORIES = \[([\s\S]*?)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1])
    if (!knownCats.includes(item.category)) fail(dirName, `category ${item.category} 不在 guides.ts 的 GUIDE_CATEGORIES 里（先加进去再发）`)
  }
  if (!DATE_RE.test(item.publishOn ?? '')) fail(dirName, `publishOn 不合法：${item.publishOn}`)
  if (!DATE_RE.test(item.updated ?? item.publishOn ?? '')) fail(dirName, `updated 不合法：${item.updated}`)
  if (!Number.isInteger(item.minutes) || item.minutes < 1 || item.minutes > 60) fail(dirName, `minutes 不合法：${item.minutes}`)
  if (typeof item.icon !== 'string' || !item.icon.trim()) fail(dirName, 'icon 不能为空')
  else if (/['\n\r]/.test(item.icon)) fail(dirName, 'icon 不能含单引号或换行（会写坏 guides.ts）')
  if (!Array.isArray(item.related)) fail(dirName, 'related 必须是数组')
  else {
    for (const s of item.related) {
      if (s === item.slug) fail(dirName, 'related 不能指向自己')
      else if (!knownSlugs.includes(s)) fail(dirName, `related 指向不存在的指南：${s}`)
    }
  }
  for (const lang of Object.keys(LOCALES)) {
    if (UPDATE) {
      if (getPath(locales[lang], `guides.${item.key}`) === undefined) fail(dirName, `mode=update 但 ${lang}.json 里没有 guides.${item.key}`)
      if (getPath(locales[lang], `meta.${item.metaKey}`) === undefined) fail(dirName, `mode=update 但 ${lang}.json 里没有 meta.${item.metaKey}`)
    } else {
      if (getPath(locales[lang], `guides.${item.key}`) !== undefined) fail(dirName, `${lang}.json 里 guides.${item.key} 已存在`)
      if (getPath(locales[lang], `meta.${item.metaKey}`) !== undefined) fail(dirName, `${lang}.json 里 meta.${item.metaKey} 已存在`)
    }
  }

  const zhLeaves = leafPaths(patch.zh ?? {})
  const enLeaves = leafPaths(patch.en ?? {})
  const zhSet = new Set(zhLeaves)
  const enSet = new Set(enLeaves)
  for (const p of zhLeaves) if (!enSet.has(p)) fail(dirName, `en.json 缺少键 ${p}`)
  for (const p of enLeaves) if (!zhSet.has(p)) fail(dirName, `zh.json 缺少键 ${p}`)
  for (const [lang, leaves] of [['zh', zhLeaves], ['en', enLeaves]]) {
    for (const p of leaves) {
      const v = getPath(patch[lang], p)
      if (typeof v !== 'string' || !v.trim()) fail(dirName, `${lang}.json 的 ${p} 不是非空字符串`)
      // 判据抄工具链：RE_HTML_TAG 来自 @intlify/message-compiler 的 detectHtmlTag，
      // 「<档位>」这类路径占位符不算 HTML，「<i>」算；@ 一律是链接消息前缀，站内文案一处都没用
      else if (RE_HTML_TAG.test(v)) fail(dirName, `${lang}.json 的 ${p} 被 vue-i18n 当 HTML，发布那天构建会失败：${v.slice(0, 40)}`)
      else if (v.includes('@')) fail(dirName, `${lang}.json 的 ${p} 含 @，vue-i18n 认作链接消息前缀（要写帧率就写「24fps 下约 20 帧」）`)
      else if (!UPDATE && getPath(locales[lang], p) !== undefined) fail(dirName, `${lang}.json 的 ${p} 会覆盖已有键`)
    }
  }
  if (itemErrors.length) {
    errors.push(...itemErrors)
    continue
  }

  // 改造条目可以不带 page.vue：不带就沿用现有页面，只拿它来核对语言包里的键
  const replacePage = fs.existsSync(pageFile)
  const source = fs.readFileSync(replacePage ? pageFile : existingPage, 'utf8')
  if (!source.includes('<GuideShell')) fail(dirName, 'page.vue 没有用 <GuideShell>')
  if (!source.includes(`title-key="guides.${item.key}.title"`)) fail(dirName, `page.vue 的 title-key 必须是 guides.${item.key}.title`)
  if (!source.includes(`lead-key="guides.${item.key}.lead"`)) fail(dirName, `page.vue 的 lead-key 必须是 guides.${item.key}.lead`)
  if (!source.includes(`:minutes="${item.minutes}"`)) fail(dirName, `page.vue 的 :minutes 与 item.minutes（${item.minutes}）不一致`)
  const relatedAttr = source.match(/:related="\[([^\]]*)\]"/)
  if (!relatedAttr) fail(dirName, 'page.vue 没有 :related')
  else {
    const pageRelated = [...relatedAttr[1].matchAll(/'([^']+)'/g)].map((m) => m[1]).sort()
    if (JSON.stringify(pageRelated) !== JSON.stringify([...item.related].sort())) {
      fail(dirName, 'page.vue 的 :related 与 item.related 不一致（枢纽页的「相关指南」会跟着错）')
    }
  }

  const merged = {}
  for (const lang of Object.keys(LOCALES)) {
    merged[lang] = structuredClone(locales[lang])
    for (const p of leafPaths(patch[lang])) setPath(merged[lang], p, getPath(patch[lang], p))
  }

  // 枢纽页是另一处渲染点：卡片要有一句 fit，分组要有分类名，缺一样界面上就是一块空白
  for (const lang of Object.keys(LOCALES)) {
    const fit = getPath(merged[lang], `guides.${item.key}.fit`)
    if (typeof fit !== 'string' || !fit.trim()) fail(dirName, `${lang}.json 缺 guides.${item.key}.fit（枢纽页卡片的「适合」那行）`)
    const cat = getPath(merged[lang], `guides.cats.${item.category}`)
    for (const field of ['title', 'desc']) {
      if (typeof cat?.[field] !== 'string' || !cat[field].trim()) {
        fail(dirName, `${lang}.json 缺 guides.cats.${item.category}.${field}（枢纽页的分类标题要用）`)
      }
    }
  }

  const { staticKeys, dynamicPatterns, prefixes, faqIds } = collectPageKeys(source)
  for (const lang of Object.keys(LOCALES)) {
    const leaves = new Set(leafPaths(merged[lang]))
    for (const k of staticKeys) {
      if (!leaves.has(k)) fail(dirName, `page.vue 用到的 ${k} 在 ${lang}.json 里不存在`)
    }
    for (const pattern of dynamicPatterns) {
      const re = patternToRegExp(pattern)
      const hits = [...leaves].filter((l) => re.test(l))
      if (!hits.length) fail(dirName, `page.vue 的动态键 ${pattern} 在 ${lang}.json 里一个都匹配不上`)
    }
    for (const prefix of prefixes) {
      const node = getPath(merged[lang], prefix)
      if (!node || typeof node !== 'object') {
        fail(dirName, `page.vue 的 prefix="${prefix}" 在 ${lang}.json 里不是一组键`)
        continue
      }
      for (const id of faqIds) {
        for (const suffix of ['q', 'a']) {
          if (typeof node[id]?.[suffix] !== 'string' || !node[id][suffix].trim()) {
            fail(dirName, `FAQ ${prefix}.${id}.${suffix} 在 ${lang}.json 里不存在或为空`)
          }
        }
      }
    }
  }
  if (itemErrors.length) {
    errors.push(...itemErrors)
    continue
  }

  // —— 应用：页面、两份语言文件、指南清单、预渲染路由、sitemap ——
  const updated = item.updated ?? item.publishOn
  const entry = `  { slug: '${item.slug}', key: '${item.key}', category: '${item.category}', minutes: ${item.minutes}, icon: '${item.icon}', updated: '${updated}' },`
  if (UPDATE) {
    const entryRe = new RegExp(`^\\s*\\{ slug: '${escapeRe(item.slug)}',.*$`, 'm')
    if (!entryRe.test(guidesTs)) fail(dirName, `${GUIDES_TS} 里找不到 ${item.slug} 的条目，无法更新`)
    else guidesTs = guidesTs.replace(entryRe, entry)
  } else if (!/\n\] as const/.test(guidesTs)) fail(dirName, `${GUIDES_TS} 里找不到 "] as const"，无法追加条目`)
  else guidesTs = guidesTs.replace(/\n\] as const/, `\n${entry}\n] as const`)

  for (const lang of Object.keys(LOCALES)) locales[lang] = merged[lang]

  const routes = [`'/guides/${item.slug}'`, `'/en/guides/${item.slug}'`]
  const routesStart = nuxtConfig.indexOf('routes: [')
  const routesEnd = routesStart === -1 ? -1 : nuxtConfig.indexOf(']', routesStart)
  if (routesStart === -1 || routesEnd === -1) fail(dirName, `${NUXT_CONFIG} 里找不到 nitro.prerender.routes 数组`)
  else {
    const segment = nuxtConfig.slice(routesStart, routesEnd)
    const missing = routes.filter((r) => !segment.includes(r))
    if (missing.length) {
      const insert = segment.includes('\n') ? `\n      ${missing.join(',\n      ')},` : `, ${missing.join(', ')}`
      nuxtConfig = `${nuxtConfig.slice(0, routesEnd)}${insert}${nuxtConfig.slice(routesEnd)}`
    }
  }

  for (const [loc, priority] of [[`${SITE}/guides/${item.slug}/`, '0.7'], [`${SITE}/en/guides/${item.slug}/`, '0.6']]) {
    if (sitemap.includes(`<loc>${loc}</loc>`)) continue
    const hub = loc.includes('/en/') ? `${SITE}/en/guides/` : `${SITE}/guides/`
    const hubAt = sitemap.indexOf(`<loc>${hub}</loc>`)
    const blockEnd = hubAt === -1 ? -1 : sitemap.indexOf('</url>', hubAt)
    if (blockEnd === -1) {
      fail(dirName, `${SITEMAP} 里找不到枢纽条目 ${hub}，无法决定插入位置`)
      continue
    }
    const block = `\n  <url>\n    <loc>${loc}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    sitemap = `${sitemap.slice(0, blockEnd + '</url>'.length)}${block}${sitemap.slice(blockEnd + '</url>'.length)}`
  }

  if (itemErrors.length) {
    errors.push(...itemErrors)
    continue
  }
  if (!UPDATE || replacePage) pagesToWrite.push({ slug: item.slug, source })
  knownSlugs.push(item.slug)
  applied.push({ dirName, slug: item.slug, publishOn: item.publishOn })
}

if (errors.length) {
  console.error(`队列校验失败，共 ${errors.length} 处，未改动任何文件：`)
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}

console.log(`今天（${TIME_ZONE}）：${todayStr}`)
for (const p of pending) console.log(`未到期：${p.dirName}（publishOn ${p.publishOn}）`)
for (const s of alreadyApplied) console.log(`已应用过，只移出队列：${s}`)

if (!APPLY) {
  console.log(applied.length ? `到期可发布 ${applied.length} 篇：${applied.map((a) => a.slug).join(', ')}（加 --apply 才会落地）` : '没有到期条目')
  process.exit(0)
}

if (!applied.length && !alreadyApplied.length) {
  console.log('没有到期条目，未改动源码')
  process.exit(0)
}

for (const lang of Object.keys(LOCALES)) {
  fs.writeFileSync(path.join(ROOT, LOCALES[lang]), `${JSON.stringify(locales[lang], null, 2)}\n`)
}
fs.writeFileSync(path.join(ROOT, GUIDES_TS), guidesTs)
fs.writeFileSync(path.join(ROOT, NUXT_CONFIG), nuxtConfig)
fs.writeFileSync(path.join(ROOT, SITEMAP), sitemap)
for (const p of pagesToWrite) {
  fs.writeFileSync(path.join(ROOT, 'app/pages/guides', `${p.slug}.vue`), p.source)
}

for (const dirName of [...applied.map((a) => a.dirName), ...alreadyApplied]) {
  fs.rmSync(path.join(QUEUE_DIR, dirName), { recursive: true, force: true })
}

console.log(`已应用 ${applied.length} 篇：${applied.map((a) => a.slug).join(', ') || '无'}`)
console.log(`已移出队列 ${applied.length + alreadyApplied.length} 个条目`)
