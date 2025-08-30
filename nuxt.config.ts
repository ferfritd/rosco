// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    mongoUri: process.env.NUXT_MONGO_URI
  },
  nitro: {
    preset: "netlify"
  }
})

