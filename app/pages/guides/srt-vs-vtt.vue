<template>
  <GuideShell title-key="guides.formats.title" lead-key="guides.formats.lead" :minutes="10" :related="['srt-editing', 'video-to-subtitles']">
    <GuideSection :n="1" :title="t('guides.formats.s1Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.formats.s1Lead') }}</p>
      <div class="grid sm:grid-cols-3 gap-4">
        <div v-for="key in ['Text', 'Track', 'Style']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.formats.s1${key}Label`) }}</div>
          <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t(`guides.formats.s1${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="2" :title="t('guides.formats.s2Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.formats.s2Lead') }}</p>
      <div class="space-y-4">
        <div v-for="fmt in ['Srt', 'Vtt', 'Ass']" :key="fmt" class="rounded-xl bg-gray-900 border border-gray-800 p-5 overflow-x-auto">
          <div class="text-xs text-gray-500 mb-3">{{ t(`guides.formats.s2Cap${fmt}`) }}</div>
          <pre v-if="fmt === 'Srt'" class="text-sm leading-relaxed font-mono text-gray-300"><code><span class="text-gray-500">1</span>
<span class="text-brand-300">00:00:07,840 --&gt; 00:00:10,320</span>
{{ t('guides.formats.s2Sample') }}</code></pre>
          <pre v-else-if="fmt === 'Vtt'" class="text-sm leading-relaxed font-mono text-gray-300"><code><span class="text-brand-300">WEBVTT</span>

<span class="text-brand-300">00:00:07.840 --&gt; 00:00:10.320 line:90% align:start</span>
{{ t('guides.formats.s2Sample') }}</code></pre>
          <pre v-else class="text-sm leading-relaxed font-mono text-gray-300"><code><span class="text-gray-500">[Script Info]</span>
<span class="text-gray-500">Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text</span>

<span class="text-brand-300">Dialogue: 0,0:00:07.84,0:00:10.32,Default,,0,0,0,,</span>{{ t('guides.formats.s2Sample') }}</code></pre>
        </div>
      </div>
      <p class="mt-4 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.formats.s2Note') }}</p>
    </GuideSection>

    <GuideSection :n="3" :title="t('guides.formats.s3Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.formats.s3Lead') }}</p>
      <div class="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <table class="w-full min-w-[640px] text-sm border-collapse">
          <thead>
            <tr class="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
              <th class="sticky left-0 z-10 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 py-2 pl-5 pr-4 font-medium">{{ t('guides.formats.tbl.thItem') }}</th>
              <th class="py-2 pr-4 font-medium">{{ t('guides.formats.tbl.thSrt') }}</th>
              <th class="py-2 pr-4 font-medium">{{ t('guides.formats.tbl.thVtt') }}</th>
              <th class="py-2 font-medium">{{ t('guides.formats.tbl.thAss') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="id in fmtRows" :key="id" class="border-b border-gray-100 dark:border-gray-800 align-top">
              <td class="sticky left-0 z-10 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 py-3 pl-5 pr-4 font-medium text-gray-900 dark:text-white">{{ t(`guides.formats.tbl.row.${id}.label`) }}</td>
              <td class="py-3 pr-4 text-gray-600 dark:text-gray-400">{{ t(`guides.formats.tbl.row.${id}.srt`) }}</td>
              <td class="py-3 pr-4 text-gray-600 dark:text-gray-400">{{ t(`guides.formats.tbl.row.${id}.vtt`) }}</td>
              <td class="py-3 text-gray-600 dark:text-gray-400">{{ t(`guides.formats.tbl.row.${id}.ass`) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </GuideSection>

    <GuideSection :n="4" :title="t('guides.formats.s4Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.formats.s4Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Detect', 'Parse', 'Export']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.formats.s4${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.formats.s4${key}Text`) }}</p>
        </div>
      </div>
      <p class="text-sm text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/50 border border-brand-100 dark:border-brand-900 rounded-lg px-3 py-2 leading-relaxed">{{ t('guides.formats.s4Note') }}</p>
    </GuideSection>

    <GuideSection :n="5" :title="t('guides.formats.s5Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.formats.s5Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in fmtChecks" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            <span class="font-semibold text-gray-900 dark:text-white">{{ t(`guides.formats.chk.${key}.label`) }}</span>
            <span class="text-xs px-2 py-0.5 rounded-full font-medium" :class="key === 'Dot' || key === 'NoMs' || key === 'Counter' ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-100 dark:border-amber-900' : 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 border border-red-100 dark:border-red-900'">{{ t(`guides.formats.chk.${key}.level`) }}</span>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.formats.chk.${key}.text`) }}</p>
        </div>
      </div>
      <GuideCallout :title="t('guides.formats.s5TipTitle')">
        {{ t('guides.formats.s5TipText') }}
      </GuideCallout>
    </GuideSection>

    <GuideSection :n="6" :title="t('guides.formats.s6Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.formats.s6Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Web', 'Edit', 'Style']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.formats.s6${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.formats.s6${key}Text`) }}</p>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.formats.s6Note') }}</p>
    </GuideSection>

    <GuideSection :n="7" :title="t('guides.formats.s7Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.formats.s7Lead') }}</p>
      <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 mb-4">
        <CommandCopy text="vv check evening-news.vtt --preset broadcast-cn" />
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.formats.s7Note') }}</p>
    </GuideSection>

    <GuideSection :n="8" :title="t('guides.formats.s8Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.formats.s8Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Enc', 'Srt', 'Vtt']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.formats.s8${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.formats.s8${key}Text`) }}</p>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.formats.s8Note') }}</p>
    </GuideSection>

    <GuideSection :n="9" :title="t('guides.formats.s9Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.formats.s9Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Media', 'Ref']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.formats.s9${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.formats.s9${key}Text`) }}</p>
        </div>
      </div>
      <GuideCallout :title="t('guides.formats.s9CalloutTitle')">
        {{ t('guides.formats.s9Note') }}
      </GuideCallout>
    </GuideSection>

    <GuideFaq prefix="guides.formats.faq" :ids="['choose', 'convert', 'cn', 'ass', 'bytes', 'reimport']" :n="10" />
  </GuideShell>
</template>

<script setup lang="ts">
const { t } = useI18n()

// 表格八行：只有「常见去处」和「转成 SRT 会掉什么」是经验性的，其余四行都对应文件里看得见的字段
const fmtRows = ['header', 'counter', 'millis', 'position', 'markup', 'style', 'where', 'loss']
// 六条与格式相关的判定，顺序与校验器里的时间戳、序号检查一致
const fmtChecks = ['Comma', 'Dot', 'Digits', 'NoMs', 'Setting', 'Counter']

useSeoMeta({
  title: () => t('meta.formats.title'),
  description: () => t('meta.formats.description'),
  keywords: () => t('meta.formats.keywords'),
  ogTitle: () => t('meta.formats.title'),
  ogDescription: () => t('meta.formats.description'),
  twitterTitle: () => t('meta.formats.title'),
  twitterDescription: () => t('meta.formats.description'),
})
</script>
