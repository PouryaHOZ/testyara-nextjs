import contentfulClient from './contentfulClient';
import { Entry } from 'contentful';
import { Document } from '@contentful/rich-text-types'; // Import Document for Rich Text

// Minimal interface for a Contentful Asset link
export interface AssetLink {
  sys: {
    id: string;
    type: 'Link';
    linkType: 'Asset';
  };
}

export interface BlogPostFields {
  title: string;
  slug: string;
  publishDate: string;
  author: string;
  content: Document; // Contentful Rich Text field
  thumbnail?: AssetLink; // Contentful Asset
}

export type BlogPost = Entry<BlogPostFields>;

export async function getBlogPosts() {
  const entries = await contentfulClient.getEntries<BlogPostFields>({
    content_type: 'blogPost',
    order: '-fields.publishDate',
  });
  return entries.items;
}

export async function getBlogPostBySlug(slug: string) {
  const entries = await contentfulClient.getEntries<BlogPostFields>({
    content_type: 'blogPost',
    'fields.slug': slug,
    limit: 1,
  });
  return entries.items[0];
}
