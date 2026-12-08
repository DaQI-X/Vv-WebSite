<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950">
    <div class="pt-24 pb-16">
      <div class="max-w-3xl mx-auto px-6">
        <div class="mb-12">
          <BreadcrumbNav :items="[{ label: t('crumb.home'), to: localePath('/') }, { label: t('footer.terms') }]" />
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">{{ t('terms.title') }}</h1>
          <p class="text-gray-500 dark:text-gray-400">{{ t('terms.updated') }}</p>
        </div>

        <div class="space-y-8">
          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('terms.scopeTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ t('terms.scopeText') }}</p>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('terms.warrantyTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ t('terms.warrantyText') }}</p>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('terms.rightsTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ t('terms.rightsText') }}</p>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('terms.thirdTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ t('terms.thirdText') }}</p>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('terms.downloadTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ t('terms.downloadText') }}</p>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('terms.privacyTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              {{ t('terms.privacyLead') }}<NuxtLink :to="localePath('/privacy')" class="text-brand-600 dark:text-brand-400 hover:underline">{{ t('terms.privacyLink') }}</NuxtLink>{{ t('terms.privacyTail') }}
            </p>
          </section>

          <section>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ t('terms.changeTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ t('terms.changeText') }}</p>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('meta.terms.title'),
  description: () => t('meta.terms.description'),
  ogTitle: () => t('meta.terms.title'),
  ogDescription: () => t('meta.terms.description'),
  twitterTitle: () => t('meta.terms.title'),
  twitterDescription: () => t('meta.terms.description'),
})
</script>
