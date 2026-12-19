<template>
  <div>
    <HeroSection />
    <FeaturesSection />
    <HowItWorksSection />
    <UseCasesSection />
    <ComparisonSection />
    <section class="py-20 md:py-28 bg-gray-50 dark:bg-gray-950">
      <div class="max-w-6xl mx-auto px-6">
        <h2 class="section-title">{{ t('faq.title') }}</h2>
        <p class="section-desc">{{ t('faq.desc') }}</p>
        <div class="max-w-3xl mx-auto">
          <FaqList prefix="faq.items" :ids="faqIds" />
        </div>
      </div>
    </section>
    <CTASection />
    <!-- 下载按钮之后再放广告位：不抢转化，也不在没同意时留空框 -->
    <div class="max-w-6xl mx-auto px-6">
      <AdSlot name="homeBottom" />
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

// 与 faq.items 下的子键一一对应；顺序就是页面上的问答顺序
const faqIds = ['pricing', 'offline', 'privacy', 'formats', 'accuracy', 'language', 'uiLang', 'export', 'download']

useSeoMeta({
  title: () => t('meta.home.title'),
  description: () => t('meta.home.description'),
  keywords: () => t('meta.home.keywords'),
  ogTitle: () => t('meta.home.title'),
  ogDescription: () => t('meta.home.ogDescription'),
  twitterTitle: () => t('meta.home.title'),
  twitterDescription: () => t('meta.home.twitterDescription'),
})
</script>
