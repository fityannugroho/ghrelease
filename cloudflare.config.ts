import { bindings, defineConfig, defineWorker, exports } from 'cf/config'

export default defineConfig({
  worker: defineWorker({
    name: 'ghrelease',
    entrypoint: './worker-entry.ts',
    compatibilityDate: '2026-12-10',
    assets: {
      htmlHandling: 'none',
      notFoundHandling: 'none',
      runWorkerFirst: ['/*', '!/_next/static/*', '!/*/_next/static/*'],
    },
    exports: {
      // Compatibility shim: existing deployed DO namespace (no destructive migration).
      DOQueueHandler: exports.durableObject({ storage: 'sqlite' }),
    },
    env: {
      ASSETS: bindings.assets(),
      // Compatibility shim: existing deployed DO namespace (no destructive migration).
      NEXT_CACHE_DO_QUEUE: bindings.durableObject({
        worker: 'ghrelease',
        exportName: 'DOQueueHandler',
      }),
    },
  }),
})
