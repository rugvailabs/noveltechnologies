/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  // The site ships no raster art — all imagery is inline SVG — so the image
  // optimizer is not in the critical path. Formats are declared anyway for
  // when real photography lands in /public.
  images: {
    formats: ['image/avif', 'image/webp'],
    // Next 16 allowlists the values `quality` may take and defaults to [75]
    // alone — anything else is silently dropped back to 75 rather than
    // erroring. Logo.tsx asks for 90 (the lockup carries fine type that
    // artefacts badly at 75), and without this line that request did nothing.
    qualities: [75, 90],
  },

  async redirects() {
    return [
      {
        // The training service dropped placement in the 2026 repositioning and
        // moved to /services/it-training. This path was live, linked from the
        // footer on every page, and is in the sitemap Google already has, so
        // it has to keep resolving.
        //
        // `permanent: true` emits a 308, which preserves the request method.
        // A 301 is the more familiar status but browsers are permitted to
        // downgrade a POST to GET on one; nothing POSTs here today, and 308 is
        // the correct choice regardless.
        source: '/services/it-training-placement',
        destination: '/services/it-training',
        permanent: true,
      },
    ]
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
}

export default nextConfig
