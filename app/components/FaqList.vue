<template>
  <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-800">
    <details v-for="(id, i) in ids" :key="id" class="group px-5 py-4" :open="i === 0">
      <summary class="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <h3 class="font-medium text-gray-900 dark:text-white">{{ t(`${prefix}.${id}.q`) }}</h3>
        <svg class="w-4 h-4 shrink-0 text-gray-400 transition-transform duration-200 group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.06l3.71-3.83a.75.75 0 1 1 1.08 1.04l-4.25 4.39a.75.75 0 0 1-1.08 0L5.21 8.27a.75.75 0 0 1 .02-1.06Z" clip-rule="evenodd" />
        </svg>
      </summary>
      <p class="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed"><RichText :text="t(`${prefix}.${id}.a`)" /></p>
    </details>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ prefix: string; ids: string[] }>()
const { t } = useI18n()

// 语言包里 ** 只用来标 <strong>（见 RichText.vue），进结构化数据前要摘掉
const plain = (s: string) => s.replace(/\*\*/g, '')

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: props.ids.map((id) => ({
            '@type': 'Question',
            name: plain(t(`${props.prefix}.${id}.q`)),
            acceptedAnswer: { '@type': 'Answer', text: plain(t(`${props.prefix}.${id}.a`)) },
          })),
        }),
      ),
    },
  ],
})
</script>
