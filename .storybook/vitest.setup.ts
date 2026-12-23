import { worker } from '../mocks/browser'

// `@storybook/addon-vitest` applies the annotations of the preview file and of the addons in main.ts itself.

// Start MSW in browser environment
beforeAll(async () => {
  await worker.start({ onUnhandledRequest: 'bypass' })
})

afterAll(() => {
  worker.stop()
})
