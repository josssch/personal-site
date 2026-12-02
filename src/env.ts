import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
    PUBLIC_SITE_BASE_URL: { public: true, static: true },
})
