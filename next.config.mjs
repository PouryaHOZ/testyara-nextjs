import remarkGfm from 'remark-gfm';

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Configure `pageExtensions` to include MDX files
    pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
    // Optionally, add any other Next.js config below
};

import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const withMDX = createMDX({
    extension: /\.mdx?$/,
    options: {
        // If you use remark-gfm, you'll also need to install it
        remarkPlugins: [remarkGfm],
        rehypePlugins: [],
        // If you use `mdx-bundler`, you can pass your custom options here
        // For example, to add `shiki` for code highlighting
    },
});

// Wrap Next.js config with MDX plugin
export default withMDX(nextConfig);
