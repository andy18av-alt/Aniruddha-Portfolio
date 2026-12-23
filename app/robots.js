const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.aniruddhavanshiv.com'

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/for/'] },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
