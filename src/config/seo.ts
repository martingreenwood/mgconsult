/**
 * Centralised SEO defaults for reuse across route meta.
 * Values align with index.html for consistency.
 */
export const baseUrl = 'https://martingreenwood.com'

export const defaultSeo = {
  title: 'PHP, CMS & Systems Integration Consultant | Martin Greenwood',
  description:
    'I help businesses fix PHP applications, build CMS websites and connect booking systems, payments and internal tools. Available for projects and ongoing support.',
  ogImage: `${baseUrl}/og-image.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogLocale: 'en_GB',
  siteName: 'Martin Greenwood',
  twitterCard: 'summary_large_image' as const,
}
