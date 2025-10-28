module.exports = {
  globDirectory: "build/",
  globPatterns: ["**/*.{js,css}"],
  swDest: "build/service-worker.js",
  runtimeCaching: [
    {
      urlPattern: /\.(?:png|jpg|jpeg|svg|gif)$/, // Cache images
      handler: "CacheFirst",
      options: {
        cacheName: "images-cache",
        expiration: {
          maxEntries: 50,
          maxAgeSeconds: 10 * 24 * 60 * 60, // 10 days
        },
      },
    },
  ],
};
