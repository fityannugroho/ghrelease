const rawBaseUrl = process.env.NEXT_PUBLIC_BASE_URL?.trim()

if (process.env.NODE_ENV === 'production' && !rawBaseUrl) {
  throw new Error(
    'NEXT_PUBLIC_BASE_URL is required for production builds (used for metadataBase/canonical/OG).',
  )
}

const normalizedBaseUrl = (rawBaseUrl || 'http://localhost:3000').replace(
  /\/+$/,
  '',
)

export const SITE_URL = normalizedBaseUrl

export const OG_IMAGE = '/og-image.png'
