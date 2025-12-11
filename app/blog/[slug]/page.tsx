import { getBlogPostBySlug, getBlogPosts } from '@/lib/contentful';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { Metadata } from 'next';
import Image from 'next/image';
import { BLOCKS, INLINES } from '@contentful/rich-text-types';
import { notFound } from 'next/navigation';
import React from 'react'; // Import React for JSX in helper function
import Link from 'next/link'; // Import Link for internal routing

interface BlogPostPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.items.map((post) => ({
    slug: post.fields.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'پست یافت نشد',
      description: 'پست وبلاگ مورد نظر شما یافت نشد.',
    };
  }

  return {
    title: post.fields.title + ' | وبلاگ تست یارا',
    description: post.fields.excerpt,
  };
}

interface AssetFile {
  url: string;
  details: {
    image: {
      height: number;
      width: number;
    };
  };
}

interface Asset {
  fields: {
    title: string;
    file: AssetFile;
  };
}

interface EmbeddedAssetNode {
  data: {
    target: Asset;
  };
}

interface HyperlinkNode {
  data: {
    uri: string;
  };
}

// Represents a generic Rich Text node for block elements
interface RichTextNode {
  nodeType: string;
  data: Record<string, unknown>;
  content: unknown[];
}

// Helper to parse simple Markdown within a string for bold
const parseInlineMarkdown = (text: string): React.ReactNode[] => {
  const elements: React.ReactNode[] = [];
  let lastIndex = 0;

  // Regex for bold: **text**
  const boldRegex = /\*\*(.*?)\*\*(?![*])/g; // Non-greedy, and ensure not followed by another *
  let match;

  while ((match = boldRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      elements.push(text.substring(lastIndex, match.index));
    }
    elements.push(<strong key={`bold-${match.index}`}>{match[1]}</strong>);
    lastIndex = boldRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    elements.push(text.substring(lastIndex));
  }
  return elements;
};

// Helper to get plain text from rich text children, for block-level markdown detection
const getPlainTextFromChildren = (children: React.ReactNode): string => {
  if (typeof children === 'string') {
    return children;
  }
  if (Array.isArray(children)) {
    return children.map(child => getPlainTextFromChildren(child)).join('');
  }
  if (React.isValidElement(children) && children.props.children) {
    return getPlainTextFromChildren(children.props.children);
  }
  return '';
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const options = {
    renderNode: {
      [BLOCKS.EMBEDDED_ASSET]: (node: EmbeddedAssetNode) => (
        <Image
          src={`https:${node.data.target.fields.file.url}`}
          height={node.data.target.fields.file.details.image.height}
          width={node.data.target.fields.file.details.image.width}
          alt={node.data.target.fields.title}
          className="my-4 rounded-lg shadow-md mx-auto"
        />
      ),
      [INLINES.HYPERLINK]: (node: HyperlinkNode, children: React.ReactNode) => {
        const isInternalLink = node.data.uri.startsWith('/');
        const linkClass = "text-emerald-600 hover:text-emerald-800 underline font-medium";

        if (isInternalLink) {
          return (
            <Link href={node.data.uri} className={linkClass}>
              {children}
            </Link>
          );
        } else {
          return (
            <a href={node.data.uri} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {children}
            </a>
          );
        }
      },
      [BLOCKS.PARAGRAPH]: (node: RichTextNode, children: React.ReactNode) => {
        const plainText = getPlainTextFromChildren(children).trim();

        // Check for Markdown headings at the start of the paragraph
        if (plainText.startsWith('### ')) {
          return <h3 className="text-2xl font-bold mt-6 mb-3 text-emerald-600">{parseInlineMarkdown(plainText.substring(4))}</h3>;
        }
        if (plainText.startsWith('## ')) {
          return <h2 className="text-3xl font-bold mt-8 mb-4 text-emerald-700">{parseInlineMarkdown(plainText.substring(3))}</h2>;
        }
        if (plainText.startsWith('# ')) {
          return <h1 className="text-4xl font-extrabold mt-10 mb-5 text-gray-900 border-b-2 border-emerald-500 pb-2">{parseInlineMarkdown(plainText.substring(2))}</h1>;
        }
        // Check for horizontal rule
        if (plainText === '---' || plainText === '***' || plainText === '___') {
            return <hr className="my-8 border-t-2 border-gray-300" />;
        }

        // If no Markdown heading or HR, render as a normal paragraph
        return <p className="mb-5 leading-relaxed text-lg text-gray-800">{children}</p>;
      },
      [BLOCKS.HEADING_1]: (node: RichTextNode, children: React.ReactNode) => <h1 className="text-4xl font-extrabold mt-10 mb-5 text-gray-900 border-b-2 border-emerald-500 pb-2">{children}</h1>,
      [BLOCKS.HEADING_2]: (node: RichTextNode, children: React.ReactNode) => <h2 className="text-3xl font-bold mt-8 mb-4 text-emerald-700">{children}</h2>,
      [BLOCKS.HEADING_3]: (node: RichTextNode, children: React.ReactNode) => <h3 className="text-2xl font-bold mt-6 mb-3 text-emerald-600">{children}</h3>,
      [BLOCKS.UL_LIST]: (node: RichTextNode, children: React.ReactNode) => <ul className="list-disc list-outside mb-5 pl-8 text-lg text-gray-700">{children}</ul>,
      [BLOCKS.OL_LIST]: (node: RichTextNode, children: React.ReactNode) => <ol className="list-decimal list-outside mb-5 pl-8 text-lg text-gray-700">{children}</ol>,
      [BLOCKS.LIST_ITEM]: (node: RichTextNode, children: React.ReactNode) => <li className="mb-2">{children}</li>,
      [BLOCKS.QUOTE]: (node: RichTextNode, children: React.ReactNode) => <blockquote className="border-l-4 border-emerald-500 pl-6 py-3 italic text-xl text-gray-700 my-6 bg-emerald-50 rounded-r-lg">{children}</blockquote>,
    },
    renderText: (text: string) => parseInlineMarkdown(text), // Apply inline markdown parsing to all raw text nodes
  };

  return (
    <main className="container mx-auto px-4 py-8 mt-16 max-w-4xl">
      <article className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
        {/* Post title, author, and date remain as before, not part of rich text content parsing */}
        {post.fields.thumbnail && (
          <Image
            src={`https:${post.fields.thumbnail.fields.file.url}`}
            alt={post.fields.title}
            width={post.fields.thumbnail.fields.file.details.image.width}
            height={post.fields.thumbnail.fields.file.details.image.height}
            className="w-full h-auto max-h-96 object-cover rounded-lg my-8 shadow-md"
          />
        )}
        <p className="text-gray-600 text-base mb-8 text-center">
          نویسنده: <span className="font-semibold text-gray-800">{post.fields.author}</span> | تاریخ: {new Date(post.sys.createdAt).toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
        <div className="prose max-w-none text-right rtl leading-relaxed text-lg">
          {documentToReactComponents(post.fields.content, options)}
        </div>
      </article>
    </main>
  );
}
