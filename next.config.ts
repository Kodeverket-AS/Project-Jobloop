import { type NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { DIGITALE_TALENTER_AKTIV, LOOP_AKTIV } from './src/config/tilbud';

// NextJS configuration
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  async redirects() {
    const skjulteSider = [
      ...(DIGITALE_TALENTER_AKTIV ? [] : ['digitale-talenter']),
      ...(LOOP_AKTIV ? [] : ['loop']),
    ];

    // Midlertidig, så sidene kan tas i bruk igjen på samme adresse
    return skjulteSider.flatMap((side) => [
      { source: `/${side}`, destination: '/', permanent: false },
      { source: `/:locale(nb|sv|en)/${side}`, destination: '/:locale', permanent: false },
    ]);
  },
  async rewrites() {
    return [
      {
        source: '/learnwell-stavanger',
        destination: 'https://endrejordal.github.io/learnwell-stavanger/',
      },
      {
        source: '/learnwell-stavanger/:path*',
        destination: 'https://endrejordal.github.io/learnwell-stavanger/:path*',
      },
    ];
  },
};

// Next-intl settings
const withNextIntl = createNextIntlPlugin();

// Let Next-intl integrate with NextJS
export default withNextIntl(nextConfig);
