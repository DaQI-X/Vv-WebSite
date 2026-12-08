<template>
  <GuideSection :n="n" :title="t('guides.faqTitle')" id="faq">
    <FaqList :prefix="prefix" :ids="ids" />
  </GuideSection>
</template>

<script setup lang="ts">
defineProps<{ prefix: string; ids: string[]; n: number }>()
const { t } = useI18n()
</script>