export * from 'vinext/server/fetch-handler'
export { default } from 'vinext/server/fetch-handler'

// Compatibility shim for existing Durable Object namespace (ghrelease_DOQueueHandler).
// Legacy OpenNext queue class no longer used by vinext runtime.
// No-op export preserves deploy contract; no destructive migration.
export class DOQueueHandler {
  state: unknown
  env: unknown
  constructor(state: unknown, env: unknown) {
    this.state = state
    this.env = env
  }
}
