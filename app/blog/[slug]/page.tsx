import { getBlogPostBySlug, getBlogPosts, BlogPost, IBlogPostFields } from '../../../lib/contentful';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { BLOCKS, INLINES, Document } from '@contentful/rich-text-types';
import NextImage from 'next/image';
import Link from 'next/link';

export async function generateStaticParams() {
  const posts = await getBlogPosts();

  return posts.items.map((post: BlogPost) => ({
    slug: (post.fields.slug as unknown as string) || '',
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    return notFound();
  }

  return {
    title: post.fields.title as unknown as string,
    description: (post.fields.excerpt as unknown as string) || undefined,
  };
}

const websiteUrl = process.env.NEXT_PUBLIC_WEBSITE_URL || 'https://www.testyara.com';

// Type guard to check if content is a valid Document
function isDocument(content: any): content is Document {
  return content && typeof content === 'object' && 'nodeType' in content && 'data' in content && 'content' in content;
}

const options = {
  renderMark: {},
  renderNode: {
    [BLOCKS.EMBEDDED_ASSET]: (node: any) => {
      const { url, details } = node.data.target.fields.file as any;
      const { width, height } = details.image;
      return (
        <NextImage
          src={`https:${url}`}
          width={width}
          height={height}
          alt={node.data.target.fields.title as string}
        />
      );
    },
    [INLINES.HYPERLINK]: (node: any, children: React.ReactNode) => {
      const { uri } = node.data;
      const isInternalLink = uri.startsWith(websiteUrl) || uri.startsWith('/');
      if (isInternalLink) {
        return <Link href={uri}>{children}</Link>;
      }
      return <a href={uri} target="_blank" rel="noopener noreferrer">{children}</a>;
    },
  },
};


export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    return notFound();
  }

  return (
    <div className="blog-post-container">
      <h1>{post.fields.title as unknown as string}</h1>
      {isDocument(post.fields.content) && documentToReactComponents(post.fields.content, options)}
    </div>
  );
}
