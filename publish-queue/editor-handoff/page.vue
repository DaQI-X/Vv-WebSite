<template>
  <GuideShell title-key="guides.handoff.title" lead-key="guides.handoff.lead" :minutes="10" :related="['srt-editing', 'term-list']">
    <GuideSection :n="1" :title="t('guides.handoff.s1Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.handoff.s1Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Srt', 'Vtt', 'Tsv']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.handoff.s1${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.handoff.s1${key}Text`) }}</p>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.handoff.s1Note') }}</p>
    </GuideSection>

    <GuideSection :n="2" :title="t('guides.handoff.s2Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.handoff.s2Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Check', 'Preset', 'Fix']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.handoff.s2${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.handoff.s2${key}Text`) }}</p>
        </div>
      </div>
      <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <CommandCopy text="vv check evening-news.srt --preset broadcast-cn" />
      </div>
    </GuideSection>

    <GuideSection :n="3" :title="t('guides.handoff.s3Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.handoff.s3Lead') }}</p>
      <div class="space-y-3">
        <div v-for="(key, i) in ['Symptom', 'Shift', 'Undo']" :key="key" class="flex gap-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <span class="text-sm font-semibold text-brand-600 dark:text-brand-400 shrink-0 w-5">{{ i + 1 }}</span>
          <div class="min-w-0">
            <div class="font-semibold text-gray-900 dark:text-white mb-1">{{ t(`guides.handoff.s3${key}Label`) }}</div>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.handoff.s3${key}Text`) }}</p>
          </div>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="4" :title="t('guides.handoff.s4Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.handoff.s4Lead') }}</p>
      <div class="space-y-3">
        <div v-for="(key, i) in ['Diff', 'Accept', 'Recheck']" :key="key" class="flex gap-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <span class="text-sm font-semibold text-brand-600 dark:text-brand-400 shrink-0 w-5">{{ i + 1 }}</span>
          <div class="min-w-0">
            <div class="font-semibold text-gray-900 dark:text-white mb-1">{{ t(`guides.handoff.s4${key}Label`) }}</div>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.handoff.s4${key}Text`) }}</p>
          </div>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="5" :title="t('guides.handoff.s5Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.handoff.s5Lead') }}</p>
      <div class="space-y-3">
        <div v-for="key in ['Name', 'Archive', 'Handoff']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.handoff.s5${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.handoff.s5${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="6" :title="t('guides.handoff.s6Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.handoff.s6Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Clock', 'Bytes', 'Save', 'Wrap']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.handoff.s6${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.handoff.s6${key}Text`) }}</p>
        </div>
      </div>
      <GuideCallout :title="t('guides.handoff.s6VerifyTitle')">
        {{ t('guides.handoff.s6VerifyText') }}
      </GuideCallout>
    </GuideSection>

    <GuideSection :n="7" :title="t('guides.handoff.s7Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.handoff.s7Lead') }}</p>
      <div class="space-y-3">
        <div v-for="key in ['Time', 'Play', 'Split', 'Merge', 'Delete']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.handoff.s7${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.handoff.s7${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideFaq prefix="guides.handoff.faq" :ids="['pr', 'jianying', 'offset', 'archive', 'vttIndex']" :n="8" />
  </GuideShell>
</template>

<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('meta.handoff.title'),
  description: () => t('meta.handoff.description'),
  keywords: () => t('meta.handoff.keywords'),
  ogTitle: () => t('meta.handoff.title'),
  ogDescription: () => t('meta.handoff.description'),
  twitterTitle: () => t('meta.handoff.title'),
  twitterDescription: () => t('meta.handoff.description'),
})
</script>
