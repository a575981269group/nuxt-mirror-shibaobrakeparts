// Nuxt 3 rebuild of https://shibaobrakeparts.com/ — mirrored markup, stylesheets and assets.
export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },
  nitro: { preset: 'node-server' },
  app: {
    head: {
      title: "Brake Calipers & Repair Kits Supplier | Shibao Brake Parts",
      htmlAttrs: { lang: 'en', class: "light" },
      bodyAttrs: {},
      link: [
    { rel: 'stylesheet', href: '/shibaobrakeparts/assets/0001-0m1su_iw3v0n9.css' },
    { rel: 'stylesheet', href: '/shibaobrakeparts/assets/0003-0hqj123acvtcs.css' },
    { rel: 'stylesheet', href: '/shibaobrakeparts/assets/0002-rZCRWbj0nznO_0GIfW3NVoqfQ8eFQssxF9burxZ6vRM.css' },
    { rel: 'stylesheet', href: '/shibaobrakeparts/assets/0005-cxNGW28inULGoW5sOYVR57tVSq7OtzXFDtZKaIcXh3I.css' },
    { rel: 'stylesheet', href: '/shibaobrakeparts/assets/0004-5DeGjOGacyhtbb6ZQQ96OgtC1fM6vwACxvc8ZlGRcu0.css' },
    { rel: 'stylesheet', href: '/shibaobrakeparts/assets/inline-1.css' },
    { rel: 'stylesheet', href: '/shibaobrakeparts/assets/fonts-extra.css' },
      ],
    },
  },
})
