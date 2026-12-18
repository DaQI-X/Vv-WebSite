/** 指南清单：枢纽页卡片与文章页「相关指南」共用同一份，slug 即路由 /guides/<slug> */
export const GUIDES = [
  { slug: 'video-to-subtitles', key: 'video', category: 'start', minutes: 6, icon: '🎬', updated: '2026-11-12' },
  { slug: 'podcast-transcription', key: 'podcast', category: 'start', minutes: 5, icon: '🎙️', updated: '2026-11-12' },
  { slug: 'srt-editing', key: 'srt', category: 'subtitle', minutes: 7, icon: '⏱️', updated: '2026-11-12' },
  { slug: 'subtitle-line-breaks', key: 'linebreak', category: 'subtitle', minutes: 9, icon: '📏', updated: '2026-12-11' },
  { slug: 'srt-vs-vtt', key: 'formats', category: 'subtitle', minutes: 10, icon: '🧾', updated: '2026-12-15' },
  { slug: 'interview-cleanup', key: 'interview', category: 'workflow', minutes: 9, icon: '✂️', updated: '2026-12-18' },
] as const

/** 枢纽页的分组顺序；没有文章的分类不渲染，新文章只要填对 category 就自动落位 */
export const GUIDE_CATEGORIES = ['start', 'subtitle', 'workflow', 'check']

export type GuideSlug = (typeof GUIDES)[number]['slug']
