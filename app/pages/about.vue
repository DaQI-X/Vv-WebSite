<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950">
    <div class="pt-24 pb-16">
      <div class="max-w-3xl mx-auto px-6">
        <div class="mb-12">
          <BreadcrumbNav :items="[{ label: t('crumb.home'), to: localePath('/') }, { label: t('footer.about') }]" />
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">{{ t('about.title') }}</h1>
          <p class="text-gray-500 dark:text-gray-400">{{ t('about.updated') }}</p>
        </div>

        <div class="space-y-8">
          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('about.whatTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              <RichText :text="t('about.whatText')" />
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('about.numbersTitle') }}</h2>
            <ul class="space-y-2 text-gray-600 dark:text-gray-400">
              <li v-for="i in 4" :key="i" class="flex items-start gap-2">
                <svg class="w-4 h-4 text-brand-500 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                <span><RichText :text="t(`about.number${i}`)" /></span>
              </li>
            </ul>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('about.dataTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
              <RichText :text="t('about.dataText')" />
            </p>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              <RichText :text="t('about.dataText2')" />
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('about.whoTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              <RichText :text="t('about.whoText')" />
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('about.getTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              <RichText :text="t('about.getText', { version: config.public.appVersion })" />
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('about.contactTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              {{ t('about.contactLead') }}
              <a :href="`mailto:${config.public.contactEmail}`" class="text-brand-600 dark:text-brand-400 hover:underline">{{ config.public.contactEmail }}</a>
              {{ t('about.contactMid') }}
              <a :href="`${config.public.githubRepo}/issues`" target="_blank" rel="noopener" class="text-brand-600 dark:text-brand-400 hover:underline">{{ t('about.contactIssues') }}</a>
              {{ t('about.contactTail') }}
            </p>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('meta.about.title'),
  description: () => t('meta.about.description'),
  ogTitle: () => t('meta.about.title'),
  ogDescription: () => t('meta.about.description'),
  twitterTitle: () => t('meta.about.title'),
  twitterDescription: () => t('meta.about.description'),
})
</script>
