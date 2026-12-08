<template>
  <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mb-6">
    <template v-for="(item, i) in items" :key="`${i}-${item.label}`">
      <svg v-if="i > 0" class="w-3 h-3 shrink-0 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
      <NuxtLink
        v-if="item.to && i < items.length - 1"
        :to="item.to"
        class="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
      >{{ item.label }}</NuxtLink>
      <span v-else aria-current="page" class="text-gray-700 dark:text-gray-300">{{ item.label }}</span>
    </template>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{ items: { label: string; to?: string }[] }>()

const config = useRuntimeConfig()
const route = useRoute()
const site = String(config.public.siteUrl).replace(/\/+$/, '')
// 与 layouts/default.vue 的 canonical 同一口径：一律补尾斜杠，否则结构化数据和规范地址指向两个 URL
const absUrl = (p: string) => `${site}${p === '/' ? '' : p.replace(/\/+$/, '')}/`

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: props.items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.label,
            item: absUrl(item.to ?? route.path),
          })),
        }),
      ),
    },
  ],
})
</script>
