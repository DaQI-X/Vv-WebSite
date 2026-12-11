<template>
  <GuideShell title-key="guides.linebreak.title" lead-key="guides.linebreak.lead" :minutes="9" :related="['srt-editing', 'video-to-subtitles']">
    <GuideSection :n="1" :title="t('guides.linebreak.s1Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.linebreak.s1Lead') }}</p>
      <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4"><RichText :text="t('guides.linebreak.s1Math')" /></p>
      <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 mb-4">
        <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t('guides.linebreak.s1ExampleTitle') }}</div>
        <p class="text-sm text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/50 border border-brand-100 dark:border-brand-900 rounded-lg px-3 py-2 leading-relaxed"><RichText :text="t('guides.linebreak.s1Example')" /></p>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.linebreak.s1Note') }}</p>
    </GuideSection>

    <GuideSection :n="2" :title="t('guides.linebreak.s2Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.linebreak.s2Lead') }}</p>
      <div class="overflow-x-auto mb-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <table class="w-full min-w-[560px] text-sm border-collapse">
          <thead>
            <tr class="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
              <th class="sticky left-0 z-10 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 py-2 pl-5 pr-4 font-medium">{{ t('guides.linebreak.tbl.thRule') }}</th>
              <th class="py-2 pr-4 font-medium">{{ t('guides.linebreak.tbl.thDefault') }}</th>
              <th class="py-2 pr-4 font-medium">{{ t('guides.linebreak.tbl.thBroadcast') }}</th>
              <th class="py-2 font-medium">{{ t('guides.linebreak.tbl.thNetflix') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="id in presetRows" :key="id" class="border-b border-gray-100 dark:border-gray-800 align-top">
              <td class="sticky left-0 z-10 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 py-3 pl-5 pr-4 font-medium text-gray-900 dark:text-white">{{ t(`guides.linebreak.tbl.row.${id}.label`) }}</td>
              <td class="py-3 pr-4 text-gray-600 dark:text-gray-400">{{ t(`guides.linebreak.tbl.row.${id}.vvDefault`) }}</td>
              <td class="py-3 pr-4 text-gray-600 dark:text-gray-400">{{ t(`guides.linebreak.tbl.row.${id}.broadcastCn`) }}</td>
              <td class="py-3 text-gray-600 dark:text-gray-400">{{ t(`guides.linebreak.tbl.row.${id}.netflixCjk`) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed"><RichText :text="t('guides.linebreak.s2Note')" /></p>
    </GuideSection>

    <GuideSection :n="3" :title="t('guides.linebreak.s3Title')">
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Hard', 'Soft', 'Count']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.linebreak.s3${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed"><RichText :text="t(`guides.linebreak.s3${key}Text`)" /></p>
        </div>
      </div>
      <GuideCallout :title="t('guides.linebreak.s3TipTitle')">
        {{ t('guides.linebreak.s3TipText') }}
      </GuideCallout>
    </GuideSection>

    <GuideSection :n="4" :title="t('guides.linebreak.s4Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.linebreak.s4Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Speed', 'Duration']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.linebreak.s4${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.linebreak.s4${key}Text`) }}</p>
        </div>
      </div>
      <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3"><RichText :text="t('guides.linebreak.s4Formula')" /></p>
      <p class="text-sm text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/50 border border-brand-100 dark:border-brand-900 rounded-lg px-3 py-2 leading-relaxed"><RichText :text="t('guides.linebreak.s4Example')" /></p>
    </GuideSection>

    <GuideSection :n="5" :title="t('guides.linebreak.s5Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.linebreak.s5Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="(step, i) in ['Split', 'Merge', 'Timing', 'Count']" :key="step" class="flex gap-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <span class="text-sm font-semibold text-brand-600 dark:text-brand-400 shrink-0 w-5">{{ i + 1 }}</span>
          <div class="min-w-0">
            <div class="font-semibold text-gray-900 dark:text-white mb-1">{{ t(`guides.linebreak.s5${step}Label`) }}</div>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.linebreak.s5${step}Text`) }}</p>
          </div>
        </div>
      </div>
      <GuideCallout type="warn" :title="t('guides.linebreak.s5WarnTitle')">
        {{ t('guides.linebreak.s5WarnText') }}
      </GuideCallout>
    </GuideSection>

    <GuideSection :n="6" :title="t('guides.linebreak.s6Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.linebreak.s6Lead') }}</p>
      <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 mb-4">
        <CommandCopy text="vv check evening-news.srt --preset broadcast-cn --fps 25" />
      </div>
      <div class="space-y-2 mb-4">
        <div v-for="code in ['Zero', 'One', 'Two']" :key="code" class="flex items-start gap-3 text-sm bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
          <span class="font-mono text-gray-900 dark:text-white shrink-0">{{ t(`guides.linebreak.s6Exit${code}Num`) }}</span>
          <span class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.linebreak.s6Exit${code}Text`) }}</span>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3"><RichText :text="t('guides.linebreak.s6Note')" /></p>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.linebreak.s6MacNote') }}</p>
    </GuideSection>

    <GuideSection :n="7" :title="t('guides.linebreak.s7Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.linebreak.s7Lead') }}</p>
      <div class="space-y-3">
        <div v-for="key in ['Gap', 'Frame']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.linebreak.s7${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.linebreak.s7${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideFaq prefix="guides.linebreak.faq" :ids="['draft', 'conflict', 'kids', 'fps']" :n="8" />
  </GuideShell>
</template>

<script setup lang="ts">
const { t } = useI18n()

// 六条规则的顺序与 preset 数据文件里的 RULE_IDS 一致：linesPerCue / charsPerLine / cueDuration / readingSpeed / minGap / frameGrid
const presetRows = ['lines', 'chars', 'duration', 'speed', 'gap', 'frame']

useSeoMeta({
  title: () => t('meta.linebreak.title'),
  description: () => t('meta.linebreak.description'),
  keywords: () => t('meta.linebreak.keywords'),
  ogTitle: () => t('meta.linebreak.title'),
  ogDescription: () => t('meta.linebreak.description'),
  twitterTitle: () => t('meta.linebreak.title'),
  twitterDescription: () => t('meta.linebreak.description'),
})
</script>
