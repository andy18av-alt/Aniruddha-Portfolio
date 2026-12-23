const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.aniruddhavanshiv.com'

export default function sitemap() {
  const lastModified = new Date()
  return [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${baseUrl}/case-studies/trustos`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/case-studies/eva`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/brief`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
  ]
}
