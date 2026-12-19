# Vv Transcribe 官网

vvscribe.com 的源码。Nuxt 3（装的是 3.21.11，`package.json` 钉 `^3.16.0`）→ `nuxt generate` 出纯静态
`.output/public` → `wrangler pages deploy` 传到 Cloudflare Pages 项目 `vv-transcribe` 的 `main` 分支。
**本站不走 Cloudflare 的 Git 集成**，产物由这里构建后直传，所以 Pages 控制台里看不到"分支预览"这种东西。

英文站 `/en/*` 是纯增量：中文是底账，英文层只允许出现中文已有的键（口径与应用侧 `src/i18n` 一致）。

## 目录

```
app/                     源码（pages / components / composables / i18n / public）
  i18n/locales/{zh,en}.json   全站文案，中英叶子数必须相等
  public/                     原样拷进产物的静态件（try 页的 wasm/权重由脚本取，不入库）
publish-queue/<slug>/    写好但还没到发布日的稿件，四个文件见下
scripts/
  publish-next.mjs       把到期的队列条目落进源码；校验不过就整体退出、一个文件都不写
  verify-site.mjs        对着构建产物做断言（不是对着源码）
  fetch-try-models.mjs   /try 那页的模型与 try-sw.js
  prune-ort-wasm.mjs     砍掉 onnxruntime-web 里用不上的那批 wasm
  deploy.sh              应急通道：CI 跑不动时手工传（见下面的差别）
```

## 两条发布链，闸门不一样

| | 触发 | 顺序 | 跑 `verify-site.mjs`？ |
| --- | --- | --- | --- |
| `deploy.yml` | push 到 `main`、或手工 dispatch | generate → wrangler | **不跑** |
| `publish.yml` | cron `0 2 * * 2,5`（北京 10:00 周二/周五）、或手工 dispatch 带 `date` | publish-next → generate → **verify** → wrangler → 提交回 main | **跑，红就不部署** |

两边用同一个并发组 `deploy-pages` 且 `cancel-in-progress: false`——中途取消会留下只传了一半的 Pages 版本。
`publish.yml` 之所以自己走完部署：`GITHUB_TOKEN` 推上去的提交不会再触发 workflow，交给 `deploy.yml` 接不到。

补跑语义：`publish-next.mjs` 选的是 **`publishOn <= today` 且按升序把到期的一次全应用**，所以错过某一天不丢稿，
下一次定时运行自动补上；要手动指定"今天"用 `workflow_dispatch` 的 `date` 入参或 `--apply --date YYYY-MM-DD`。

`publish.yml` 的 `Decide whether to build` 只允许 `publish-queue/`、`app/`、`nuxt.config.ts` 出现脏改动，
其余路径直接 exit 1——脚本改错地方时要它拦住。

## 队列条目（`publish-queue/<slug>/`）

- `item.json` — `{ publishOn, slug, key, metaKey, minutes, icon, category, updated?, related[] }`；
  改造已发布的文章写 `"mode": "update"`
- `page.vue` — 文章页，`GuideShell` 的 title-key / lead-key 必须是 `guides.<key>.title` / `.lead`
- `zh.json` / `en.json` — 要并进语言包的片段（`guides.<key>.*` 与 `meta.<metaKey>.*`），**键集合必须完全一致**

`category` 决定这篇在枢纽页落到哪一组，且该组的 title/desc 双语都得有；`guides.<key>.fit` 是卡片上那句
"适合谁"。这两条是从界面上的渲染点反推的，不是形式要求。

## 已知的五颗地雷

1. **首页 FAQ 加键要改两处。** `app/components/FaqList.vue` 按传进来的 `ids` 生成 `FAQPage` 的 schema，
   所以往 `faq.items` 加一条必须同时加进 `app/pages/index.vue` 的 `faqIds`，否则 `verify-site.mjs` 的
   条数对账立刻红。（`docs.vue` 的 `faqIds` 只管顺序，没有 schema 约束。）
2. **文案里不能出现 ASCII 尖括号。** `unplugin-vue-i18n` 把 message 当 HTML 解析，`<install root>` 这种
   写法会让 `generate` 在 200ms 内红掉。中文侧不报——"中文过、英文红"是正常现象，不是环境坏了。
   要写路径就写 `安装根目录`，或者用全角。
3. **构建失败之后 `verify-site.mjs` 会撒谎。** 它只判 `.output/public` 存在与否，不判新旧。
   `generate` 挂了一次再跑 verify，拿到的是一轮之前的产物，于是报出一整份"指南缺失"的假清单。
   本地连跑就 `rm -rf .output && pnpm run generate && node scripts/verify-site.mjs`。
4. **版本号与体积数字是手工同步的。** 单一来源只有 `nuxt.config.ts` 的 `appVersion`，读取点五处
   （`CTASection` / `AppFooter` / `about` / `guides/index` / `useDownload`）。指南正文里的版本号和
   "安装包 XXXMB / 模型 148MB / 103 MiB" 这类数字是**散在语言包里的字符串**（安装包那三个数每次跟版都要改，
   见 `install.diskText`），应用发版不会自动带上它们——
   每次应用发版后要人工扫一遍已发布页与队列稿，尤其那些"没有 X / 不支持 X"的排他陈述。

5. **定时链那一步会拦"没被忽略的文件"。** `publish.yml` 的 `Decide whether to build` 只放行
   `publish-queue/`、`app/`、`nuxt.config.ts` 三条路径，出现别的路径就 `exit 1`——它的用途是"有东西没被
   `.gitignore` 兜住"时别让它混进提交。所以新增根级文件（比如这份 README）要先老老实实提交进 `main`，
   留在工作区里等定时跑会把那一次的发布整个拦掉。历史上真踩过一次边缘情况：`.gitignore` 写的是 `dist/`
   （带斜杠只匹配目录），于是仓库里躺过一份指向本机绝对路径的 `dist` 符号链接，别人 clone 下来是个断链——
   2026-12-19 已删并把规则改成不带斜杠的 `dist`。

## 本地

```bash
pnpm install
pnpm dev                      # http://localhost:3000
pnpm run try:models           # /try 那页要用的模型与 try-sw.js（产物目录都在 .gitignore 里）
pnpm run generate             # = nuxt generate + prune-ort-wasm，产物在 .output/public
node scripts/verify-site.mjs  # 对着产物断言；先确保 .output 是这一轮生成的
pnpm run preview
```

`scripts/deploy.sh` 是应急通道（CI 挂了 / Secrets 没配 / 要先出个预览）。它现在按顺序跑
`try:models` → `rm -rf .output` → `generate` → `verify-site.mjs` → 直传，任何一道红都不上传——
前两道是 2026-12-19 补的（原来只跑 generate 就直传，而 `package.json` 的 `generate` 不含 `try:models`，
手工传很容易把 `/try` 的模型留在上一版）。**仍有一处差别**：`deploy.yml` 那道「官网 `appVersion`
必须能在应用仓库找到对应 Release」的核对脚本不做（它要打 GitHub API），所以手工传生产之前自己看一眼
`nuxt.config.ts` 那个数——写一个还没发出去的版本，官网就是在宣传不存在的东西。用完记得把提交并到
`main`，让 CI 产物和仓库对上。
