import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    // Every specific group repeats private exclusions: matching bots do not inherit '*'.
    // Training access is unchanged from the prior wildcard policy; it is not a ranking promise.
    rules: [
      { userAgent: ['Googlebot', 'bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'Claude-User', 'ChatGPT-User'], allow: '/', disallow: ['/admin', '/api', '/onboarding'] },
      { userAgent: ['Google-Extended', 'GPTBot', 'ClaudeBot'], allow: '/', disallow: ['/admin', '/api', '/onboarding'] },
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/onboarding'] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
