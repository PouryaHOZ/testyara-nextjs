/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
          {
            source: '/Shj',
            destination: '/shabih-saz-jalaseh',
            permanent: true,
          },
        ];
    },
};

export default nextConfig;
