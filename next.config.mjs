/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
          {
            source: '/Shj',
            destination: '/shabih-saz-jalaseh',
            permanent: true,
          },{
            source: '/Main',
            destination: '/',
            permanent: true,
          },{
            source: '/Mosaheh',
            destination: '/mosaheh',
            permanent: true,
          },{
            source: '/DarsGir',
            destination: '/darsadgir',
            permanent: true,
          },{
            source: '/TarazN',
            destination: '/takhmin',
            permanent: true,
          },{
            source: '/takhmin-taraz',
            destination: '/takhmin',
            permanent: true,
          },
        ];
    },
};

export default nextConfig;
