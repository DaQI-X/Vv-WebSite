#!/usr/bin/env bash
# Vv 官网部署：本地 generate → 直传 Cloudflare Pages（本站不走 Cloudflare 的 Git 集成）
#
# 生产默认路径已改成 CI：push 到 git main → .github/workflows/deploy.yml 构建并上传。
# 这个脚本留作应急通道（CI 跑不动、Secrets 没配、要先出 dev 预览时手工传）。手工传 main 的内容
# 来自本地工作区而不是 git main，用完记得把提交并到 main，让 CI 产物和仓库对上。
#
# 2026-12-19 起这条通道与 CI 的差别只剩「谁跑的」：取 /try 模型、生成、verify 三道都在，
# 因为少任何一道都是「传上去才知道坏了」——所以挂了就别传，而不是传上去再改。
#
#   ./scripts/deploy.sh              部署到 dev 分支 → https://dev.vv-transcribe.pages.dev（预览）
#   ./scripts/deploy.sh main         部署到 main 分支 = 生产 https://vvscribe.com
#   ./scripts/deploy.sh main --yes   跳过交互确认（仅在已明确同意这次部署时使用）
set -euo pipefail

cd "$(dirname "$0")/.."

BRANCH="${1:-dev}"
CONFIRM="${2:-}"

if [ "$BRANCH" != "dev" ] && [ "$BRANCH" != "main" ]; then
  echo "分支只能是 dev（预览）或 main（生产），收到：$BRANCH" >&2
  exit 2
fi

if [ "$BRANCH" = "main" ]; then
  TARGET="生产 https://vvscribe.com"
else
  TARGET="预览 https://dev.vv-transcribe.pages.dev"
fi

if [ "$CONFIRM" != "--yes" ]; then
  read -r -p "即将构建并部署到 $BRANCH（$TARGET），输入 yes 继续: " REPLY
  if [ "$REPLY" != "yes" ]; then
    echo "已取消，未部署"
    exit 1
  fi
fi

echo "==> pnpm run try:models"
# 缺这一棒线上 /try 会 404 模型文件（模型不进 git，产物在 app/public/try-models/）。
# scripts/.model-cache 命中时不联网，所以挂了基本等于「这台机器既没有缓存也没有网络」——
# 那种情况下传上去的是一份 /try 坏掉的产物，宁可不动。
pnpm run try:models

echo "==> pnpm run generate"
# 先清掉上一轮的产物：verify-site.mjs 只看 .output/public 存在与否、不看新旧，
# 构建半途失败时它会拿旧那一份比，报出一整张「指南缺失」的假清单（也放行了不该放行的东西）。
rm -rf .output
pnpm run generate

echo "==> node scripts/verify-site.mjs"
node scripts/verify-site.mjs

echo "==> 上传 .output/public 到 $BRANCH（$TARGET）"
# 与 CI 的 deploy.yml 用同一个来源：wrangler 是 devDependency，版本钉在 package.json、
# 完整性哈希钉在 pnpm-lock.yaml。别改回 npx —— 那样只钉版本号、不校验内容，且本地能传 CI 传不出的分裂更难查。
pnpm exec wrangler pages deploy .output/public \
  --project-name=vv-transcribe \
  --branch="$BRANCH" \
  --commit-dirty=true
