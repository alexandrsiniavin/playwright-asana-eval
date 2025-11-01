import { defineConfig, devices } from "@playwright/test";

export default defineConfig({

    use: {
        baseURL: 'https://animated-gingersnap-8cf7f2.netlify.app/',
        trace: 'on-first-retry',
        video: 'retain-on-failure',
        screenshot: 'only-on-failure',
        headless: false
    },
    retries: 1,
    projects: [
        {name: 'chromium', use: {...devices['Desktop Chrome']}},
    ]
})