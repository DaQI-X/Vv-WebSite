<template>
  <GuideShell title-key="guides.precheck.title" lead-key="guides.precheck.lead" :minutes="10" :related="['srt-editing', 'video-to-subtitles']">
    <GuideSection :n="1" :title="t('guides.precheck.s1Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.precheck.s1Lead') }}</p>
      <div class="space-y-3">
        <div v-for="key in ['Struct', 'Preset', 'Levels']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.precheck.s1${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.precheck.s1${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="2" :title="t('guides.precheck.s2Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.precheck.s2Lead') }}</p>
      <div class="space-y-3">
        <div v-for="(key, i) in ['Fix', 'Shift', 'Preset']" :key="key" class="flex gap-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <span class="text-sm font-semibold text-brand-600 dark:text-brand-400 shrink-0 w-5">{{ i + 1 }}</span>
          <div class="min-w-0">
            <div class="font-semibold text-gray-900 dark:text-white mb-1">{{ t(`guides.precheck.s2${key}Label`) }}</div>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.precheck.s2${key}Text`) }}</p>
          </div>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="3" :title="t('guides.precheck.s3Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.precheck.s3Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="(key, i) in ['Ex1', 'Ex2', 'Ex3']" :key="key" class="flex gap-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <span class="text-sm font-semibold text-brand-600 dark:text-brand-400 shrink-0 w-5">{{ i + 1 }}</span>
          <div class="min-w-0">
            <div class="font-semibold text-gray-900 dark:text-white mb-1">{{ t(`guides.precheck.s3${key}Label`) }}</div>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.precheck.s3${key}Text`) }}</p>
          </div>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.precheck.s3Note') }}</p>
    </GuideSection>

    <GuideSection :n="4" :title="t('guides.precheck.s4Title')">
      <div class="space-y-3">
        <div v-for="key in ['Json', 'Custom', 'Same']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.precheck.s4${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.precheck.s4${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="5" :title="t('guides.precheck.s5Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.precheck.s5Lead') }}</p>
      <div class="space-y-3">
        <div v-for="(key, i) in ['Step1', 'Step2', 'Step3', 'Step4']" :key="key" class="flex gap-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <span class="text-sm font-semibold text-brand-600 dark:text-brand-400 shrink-0 w-5">{{ i + 1 }}</span>
          <div class="min-w-0">
            <div class="font-semibold text-gray-900 dark:text-white mb-1">{{ t(`guides.precheck.s5${key}Label`) }}</div>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.precheck.s5${key}Text`) }}</p>
          </div>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="6" :title="t('guides.precheck.s6Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.precheck.s6Lead') }}</p>
      <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 mb-4">
        <CommandCopy text="vv check evening-news.srt --preset broadcast-cn --fps 25" />
      </div>
      <div class="space-y-3">
        <div v-for="key in ['Arg', 'Pipe', 'Code']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.precheck.s6${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.precheck.s6${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="7" :title="t('guides.precheck.s7Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.precheck.s7Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Order', 'Locate', 'Json']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.precheck.s7${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.precheck.s7${key}Text`) }}</p>
        </div>
      </div>
      <div class="rounded-xl bg-gray-900 border border-gray-800 p-5 overflow-x-auto mb-4">
        <pre class="text-sm leading-relaxed font-mono text-gray-300"><code>{
  "format": "srt",
  "cueCount": 30,
  "preset": {
    "schema": 1,
    "id": "broadcast-cn",
    "title": "广电对外译制档（中文上屏字幕）",
    "why": "…",
    "rules": {
      "linesPerCue": { "level": "error", "cite": "…9.4b", "source": "…", "max": 2 },
      "charsPerLine": { "level": "error", "cite": "…", "source": "…", "counting": "…", "max": 15 },
      "cueDuration": { "level": "error", "cite": "…", "source": "…", "min": 1, "max": 7 },
      "readingSpeed": { "level": "error", "cite": "…", "source": "…", "maxCharsPerSecond": 9 },
      "minGap": { "level": "off", "cite": "…", "source": "…", "min": 0.08 },
      "frameGrid": { "level": "info", "cite": "…9.3", "source": "…" }
    }
  },
  "fps": 25,
  "findings": [
    {
      "layer": "L1",
      "level": "error",
      "rule": "timing",
      "cue": 14,
      "message": "第 14 条的止点比起点还早（差了 1.400 秒）…",
      "line": 57,
      "detail": "00:00:41,200 --&gt; 00:00:39,800"
    },
    {
      "layer": "L2",
      "level": "error",
      "rule": "linesPerCue",
      "message": "第 7 条上屏 3 行，本档上限 2 行 —— 依据：《广播电视和网络视听节目对外译制规范》9.4b",
      "cue": 7,
      "line": 28,
      "detail": "…"
    }
  ],
  "summary": { "error": 2, "warn": 0, "info": 1 },
  "checked": [ "每屏行数", "每行字数", "停留时长", "阅读速度", "帧格对齐" ],
  "skipped": [ { "rule": "minGap", "label": "相邻间隙", "reason": "…" } ],
  "exitCode": 1
}</code></pre>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.precheck.s7SampleNote') }}</p>
    </GuideSection>

    <GuideSection :n="8" :title="t('guides.precheck.s8Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.precheck.s8Lead') }}</p>
      <div class="space-y-3">
        <div v-for="key in ['Words', 'L3', 'Gap', 'Disk']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.precheck.s8${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.precheck.s8${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideFaq prefix="guides.precheck.faq" :ids="['default', 'passed', 'windows', 'fps', 'script', 'rerun']" :n="9" />
  </GuideShell>
</template>

<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('meta.precheck.title'),
  description: () => t('meta.precheck.description'),
  keywords: () => t('meta.precheck.keywords'),
  ogTitle: () => t('meta.precheck.title'),
  ogDescription: () => t('meta.precheck.description'),
  twitterTitle: () => t('meta.precheck.title'),
  twitterDescription: () => t('meta.precheck.description'),
})
</script>
