export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@regle/nuxt'],

  devtools: {
    enabled: true
  },

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2026-06-30'
})
