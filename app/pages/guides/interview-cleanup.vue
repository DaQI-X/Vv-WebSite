<template>
  <GuideShell title-key="guides.interview.title" lead-key="guides.interview.lead" :minutes="9" :related="['srt-editing', 'podcast-transcription']">
    <GuideSection :n="1" :title="t('guides.interview.s1Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.interview.s1Lead') }}</p>
      <div class="grid sm:grid-cols-3 gap-4">
        <div v-for="key in ['Import', 'Speaker', 'Plan']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.interview.s1${key}Label`) }}</div>
          <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t(`guides.interview.s1${key}Text`) }}</p>
        </div>
      </div>
    </GuideSection>

    <GuideSection :n="2" :title="t('guides.interview.s2Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.interview.s2Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="(step, i) in ['Split', 'Merge', 'Edit', 'Delete']" :key="step" class="flex gap-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <span class="text-sm font-semibold text-brand-600 dark:text-brand-400 shrink-0 w-5">{{ i + 1 }}</span>
          <div class="min-w-0">
            <div class="font-semibold text-gray-900 dark:text-white mb-1">{{ t(`guides.interview.s2${step}Label`) }}</div>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.interview.s2${step}Text`) }}</p>
          </div>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.interview.s2Note') }}</p>
    </GuideSection>

    <GuideSection :n="3" :title="t('guides.interview.s3Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.interview.s3Lead') }}</p>
      <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5 mb-4">
        <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t('guides.interview.s3ShiftLabel') }}</div>
        <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">{{ t('guides.interview.s3ShiftText') }}</p>
        <p class="text-sm text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/50 border border-brand-100 dark:border-brand-900 rounded-lg px-3 py-2 leading-relaxed">{{ t('guides.interview.s3ShiftExample') }}</p>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.interview.s3Note') }}</p>
    </GuideSection>

    <GuideSection :n="4" :title="t('guides.interview.s4Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.interview.s4Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Upload', 'How', 'Quirk']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.interview.s4${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.interview.s4${key}Text`) }}</p>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.interview.s4Note') }}</p>
    </GuideSection>

    <GuideSection :n="5" :title="t('guides.interview.s5Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.interview.s5Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="key in ['Local', 'Ai', 'Accept']" :key="key" class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <div class="font-semibold text-gray-900 dark:text-white mb-2">{{ t(`guides.interview.s5${key}Label`) }}</div>
          <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.interview.s5${key}Text`) }}</p>
        </div>
      </div>
      <GuideCallout type="warn" :title="t('guides.interview.s5WarnTitle')">
        {{ t('guides.interview.s5WarnText') }}
      </GuideCallout>
    </GuideSection>

    <GuideSection :n="6" :title="t('guides.interview.s6Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.interview.s6Lead') }}</p>
      <div class="space-y-3 mb-4">
        <div v-for="(step, i) in ['List', 'Replace', 'Check']" :key="step" class="flex gap-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <span class="text-sm font-semibold text-brand-600 dark:text-brand-400 shrink-0 w-5">{{ i + 1 }}</span>
          <div class="min-w-0">
            <div class="font-semibold text-gray-900 dark:text-white mb-1">{{ t(`guides.interview.s6${step}Label`) }}</div>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ t(`guides.interview.s6${step}Text`) }}</p>
          </div>
        </div>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ t('guides.interview.s6Note') }}</p>
    </GuideSection>

    <GuideSection :n="7" :title="t('guides.interview.s7Title')">
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.interview.s7Lead') }}</p>
      <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{{ t('guides.interview.s7Note') }}</p>
      <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">{{ t('guides.interview.s7Check') }}</p>
      <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <CommandCopy text="vv check interview-final.srt --preset vv-default" />
      </div>
    </GuideSection>

    <GuideFaq prefix="guides.interview.faq" :ids="['speaker', 'srtImport', 'dedupe', 'names']" :n="8" />
  </GuideShell>
</template>

<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('meta.interview.title'),
  description: () => t('meta.interview.description'),
  keywords: () => t('meta.interview.keywords'),
  ogTitle: () => t('meta.interview.title'),
  ogDescription: () => t('meta.interview.description'),
  twitterTitle: () => t('meta.interview.title'),
  twitterDescription: () => t('meta.interview.description'),
})
</script>
