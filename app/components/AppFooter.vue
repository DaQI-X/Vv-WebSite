<template>
  <!-- 底部留白要高于「回到顶部」悬浮按钮（bottom-8 + 48px），否则版本号那一行会被压住 -->
  <footer class="bg-gray-900 dark:bg-gray-950 text-gray-400 dark:text-gray-500 pt-12 pb-24">
    <div class="max-w-6xl mx-auto px-6">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-2">
          <img src="/logo.png" alt="Vv Transcribe" class="h-7 w-auto" />
          <span class="text-white font-semibold">Vv Transcribe</span>
        </NuxtLink>
        <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
          <a :href="homeHash('features')" class="hover:text-white transition-colors">{{ t('footer.features') }}</a>
          <a :href="homeHash('how-it-works')" class="hover:text-white transition-colors">{{ t('footer.flow') }}</a>
          <a :href="homeHash('use-cases')" class="hover:text-white transition-colors">{{ t('footer.scenes') }}</a>
          <NuxtLink :to="localePath('/docs')" class="hover:text-white transition-colors">{{ t('footer.docs') }}</NuxtLink>
          <NuxtLink :to="localePath('/guides')" class="hover:text-white transition-colors">{{ t('footer.guides') }}</NuxtLink>
          <NuxtLink :to="localePath('/try')" class="hover:text-white transition-colors">{{ t('footer.try') }}</NuxtLink>
          <NuxtLink :to="localePath('/about')" class="hover:text-white transition-colors">{{ t('footer.about') }}</NuxtLink>
          <NuxtLink :to="localePath('/privacy')" class="hover:text-white transition-colors">{{ t('nav.privacy') }}</NuxtLink>
          <NuxtLink :to="localePath('/terms')" class="hover:text-white transition-colors">{{ t('footer.terms') }}</NuxtLink>
          <a :href="homeHash('download')" class="hover:text-white transition-colors">{{ t('footer.download') }}</a>
          <a :href="`mailto:${config.public.contactEmail}`" class="hover:text-white transition-colors">{{ t('footer.contact') }}</a>
          <!-- 撤回同意的入口。没配广告时整颗不出现：没有可决定之事的开关不进界面 -->
          <button
            v-if="adsConfigured"
            type="button"
            class="text-left hover:text-white transition-colors"
            @click="openBanner"
          >
            {{ t('footer.cookieSettings') }}
          </button>
          <a :href="config.public.githubRepo" target="_blank" rel="noopener" class="text-gray-400 hover:text-white transition-colors" aria-label="GitHub">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>
      </div>
      <div class="border-t border-gray-800 dark:border-gray-800 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p>{{ t('footer.copyright', { year: new Date().getFullYear() }) }}</p>
        <p class="text-gray-500 dark:text-gray-600">{{ t('footer.version', { version: config.public.appVersion }) }} · <a :href="`${config.public.githubRepo}/releases`" target="_blank" rel="noopener" class="text-gray-400 hover:text-white transition-colors">{{ t('footer.changelog') }}</a></p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const { t } = useI18n()
const localePath = useLocalePath()
const { adsConfigured, openBanner } = useSiteAds()
const homeHash = (hash: string) => `${localePath('/').replace(/\/+$/, '')}/#${hash}`
</script>
