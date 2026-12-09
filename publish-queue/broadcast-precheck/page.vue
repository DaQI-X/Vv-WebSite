<template>
  <GuideShell title-key="guides.precheck.title" lead-key="guides.precheck.lead" :minutes="8" :related="['srt-editing', 'video-to-subtitles']">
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

    <GuideFaq prefix="guides.precheck.faq" :ids="['default', 'passed', 'windows', 'fps']" :n="6" />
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
