<template>
  <GuideShell title-key="guides.termlist.title" lead-key="guides.termlist.lead" :minutes="9" :related="['interview-cleanup', 'srt-editing']">
    <GuideSection :n="1" :title="t('guides.termlist.s1Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.termlist.s1Lead') }}</p>
      <div class="space-y-3">
        <div v-for="key in ['Built', 'Dict', 'Gap']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.termlist.s1${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.termlist.s1${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="2" :title="t('guides.termlist.s2Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.termlist.s2Lead') }}</p>
      <div class="overflow-x-auto mb-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <table class="w-full min-w-[560px] text-sm border-collapse">
          <thead>
            <tr class="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
              <th class="sticky left-0 z-10 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 py-2 pl-5 pr-4 font-medium">{{ t('guides.termlist.tbl.thCol') }}</th>
              <th class="py-2 pr-4 font-medium">{{ t('guides.termlist.tbl.thWhat') }}</th>
              <th class="py-2 font-medium">{{ t('guides.termlist.tbl.thWhy') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="id in tableRows" :key="id" class="border-b border-gray-100 dark:border-gray-800 align-top">
              <td class="sticky left-0 z-10 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 py-3 pl-5 pr-4 font-medium text-gray-900 dark:text-white">{{ t(`guides.termlist.tbl.row.${id}.label`) }}</td>
              <td class="py-3 pr-4 text-gray-600 dark:text-gray-400">{{ t(`guides.termlist.tbl.row.${id}.what`) }}</td>
              <td class="py-3 text-gray-600 dark:text-gray-400">{{ t(`guides.termlist.tbl.row.${id}.why`) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.termlist.s2Note') }}</p>
    </GuideSection>

    <GuideSection :n="3" :title="t('guides.termlist.s3Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.termlist.s3Lead') }}</p>
      <div class="space-y-3">
        <div v-for="(key, i) in ['Replace', 'Diff', 'Check']" :key="key" class="flex gap-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <span class="text-sm font-semibold text-brand-600 dark:text-brand-400 shrink-0 w-5">{{ i + 1 }}</span>
          <div class="min-w-0">
            <div class="font-semibold text-gray-900 dark:text-white mb-1">{{ t(`guides.termlist.s3${key}Label`) }}</div>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.termlist.s3${key}Text`) }}</p>
          </div>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="4" :title="t('guides.termlist.s4Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.termlist.s4Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Width', 'Order']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.termlist.s4${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.termlist.s4${key}Text`) }}</p>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.termlist.s4Note') }}</p>
    </GuideSection>

    <GuideSection :n="5" :title="t('guides.termlist.s5Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.termlist.s5Lead') }}</p>
      <div class="space-y-3">
        <div v-for="key in ['Master', 'Per', 'Owner']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.termlist.s5${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.termlist.s5${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="6" :title="t('guides.termlist.s6Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.termlist.s6Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Rule', 'Dict', 'Ai']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.termlist.s6${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.termlist.s6${key}Text`) }}</p>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.termlist.s6Note') }}</p>
    </GuideSection>

    <GuideSection :n="7" :title="t('guides.termlist.s7Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.termlist.s7Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Cut', 'Count', 'Dist']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.termlist.s7${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.termlist.s7${key}Text`) }}</p>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.termlist.s7Note') }}</p>
    </GuideSection>

    <GuideSection :n="8" :title="t('guides.termlist.s8Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.termlist.s8Lead') }}</p>
      <div class="space-y-3">
        <div v-for="key in ['Profile', 'Restart', 'NoModel']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.termlist.s8${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.termlist.s8${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideFaq prefix="guides.termlist.faq" :ids="['ai', 'dict', 'cli', 'share', 'hot']" :n="9" />
  </GuideShell>
</template>

<script setup lang="ts">
const { t } = useI18n()

const tableRows = ['term', 'wrong', 'source', 'scope']

useSeoMeta({
  title: () => t('meta.termlist.title'),
  description: () => t('meta.termlist.description'),
  keywords: () => t('meta.termlist.keywords'),
  ogTitle: () => t('meta.termlist.title'),
  ogDescription: () => t('meta.termlist.description'),
  twitterTitle: () => t('meta.termlist.title'),
  twitterDescription: () => t('meta.termlist.description'),
})
</script>
