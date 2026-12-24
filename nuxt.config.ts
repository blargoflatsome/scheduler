// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // Claude's worktrees have their own node_modules; watching those can use gigabytes of memory in dev.
  ignore: ['.claude'],
  modules: ['@nuxt/eslint', '@nuxt/ui'],
  css: ['@/assets/css/main.css'],
  ui: {
    // Always dark
    colorMode: false,
  },
  nitro: {
    // Event data. On Netlify it lives in Netlify Blobs;
    // in `npm run dev` it's kept in .data/partyfinder (gitignored).
    storage: {
      partyfinder: { driver: 'netlify-blobs', name: 'party-finder', consistency: 'strong' },
    },
    devStorage: {
      partyfinder: { driver: 'fs', base: './.data/partyfinder' },
      // Nitro's own, plus `ignore`. Every build replaces .nuxt/dev, and Node on Windows reports a deleted
      // folder it's watching forever: 1.5 CPU cores and gigabytes of memory (nodejs/node#61398).
      build: { driver: 'fs', base: './.nuxt', ignore: ['**/node_modules/**', '**/.git/**', '**/.nuxt/dev'] },
    },
  },
  routeRules: {
    '/': { redirect: '/schedule' },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
    },
  },
})
