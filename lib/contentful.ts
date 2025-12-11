import { createClient, Entry, Asset, EntryFields, ChainModifiers, LocaleCode, EntrySkeletonType } from 'contentful';
import { Document } from '@contentful/rich-text-types'; // Import Document for Rich Text

const spaceId = process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID;
const accessToken = process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN;

if (!spaceId || !accessToken) {
  throw new Error(
    'Contentful environment variables not set. Please set NEXT_PUBLIC_CONTENTFUL_SPACE_ID and NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN'
  );
}

const contentfulClient = createClient({
  space: spaceId,
  accessToken: accessToken,
});

export interface IAssetFields {
  title: string;
  description?: string;
  file?: {
    url: string;
    details: {
      size: EntryFields.Number;
      image?: {
        width: EntryFields.Number;
        height: EntryFields.Number;
      };
    };
    fileName: EntryFields.Symbol;
    contentType: EntryFields.Symbol;
  };
}

export interface IAssetSkeleton extends EntrySkeletonType {
  contentTypeId: string; // The content type ID for an asset is not fixed like a blog post
  fields: IAssetFields;
}
export type AssetType = Entry<IAssetSkeleton, ChainModifiers, LocaleCode>;


export interface IBlogPostFields {
  title: string;
  slug: string;
  publishDate: EntryFields.Date;
  author: string;
  content: EntryFields.RichText; // Contentful Rich Text field
  thumbnail?: AssetType;
  excerpt?: string;
  categories?: string[];
  tags?: string[];
}

export interface IBlogPostSkeleton extends EntrySkeletonType {
  contentTypeId: 'post'; // Use 'post' as the consistent content type ID
  fields: IBlogPostFields;
}

export type BlogPost = Entry<IBlogPostSkeleton, ChainModifiers, LocaleCode>;

interface BlogPostsResponse {
  items: BlogPost[];
  total: number;
}

interface GetBlogPostsOptions {
  limit?: number;
  skip?: number;
  query?: string;
  categories?: string[];
  tags?: string[];
}

export async function getBlogPosts(options?: GetBlogPostsOptions): Promise<BlogPostsResponse> {
  const { query, categories, tags, ...contentfulOptions } = options || {};

  try {
    const response = await contentfulClient.getEntries<IBlogPostSkeleton>({
      content_type: 'post', // Use the consistent content type ID
      order: ['-sys.createdAt'],
      ...contentfulOptions,
      ...(query ? { 'fields.title[match]': query } : {}),
      ...(query ? { 'fields.excerpt[match]': query } : {}),
      ...(categories && categories.length > 0 ? { 'fields.categories[in]': categories.join(',') } : {}),
      ...(tags && tags.length > 0 ? { 'fields.tags[in]': tags.join(',') } : {}),
    });
    return { items: response.items, total: response.total };
  } catch (error) {
    console.error('Error fetching blog posts from Contentful:', error);
    return { items: [], total: 0 };
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const response = await contentfulClient.getEntries<IBlogPostSkeleton>({
      content_type: 'post', // Use the consistent content type ID
      limit: 1,
      ['fields.slug' as keyof IBlogPostFields]: slug,
    });
    return response.items[0] || null;
  } catch (error) {
    console.error('Error fetching blog post by slug from Contentful:', error);
    return null;
  }
}

// Define a minimal skeleton for categories only
interface ICategorySkeleton extends EntrySkeletonType {
  contentTypeId: 'post';
  fields: Pick<IBlogPostFields, 'categories'>;
}

export async function getUniqueCategories(): Promise<string[]> {
  try {
    const response = await contentfulClient.getEntries<ICategorySkeleton>({
      content_type: 'post',
      select: ['fields.categories'],
    });

    const categories = new Set<string>();
    response.items.forEach(entry => {
      if (entry.fields.categories) {
        (entry.fields.categories as string[]).forEach((cat: string) => categories.add(cat));
      }
    });
    return Array.from(categories);
  } catch (error) {
    console.error('Error fetching unique categories from Contentful:', error);
    return [];
  }
}

// Define a minimal skeleton for tags only
interface ITagSkeleton extends EntrySkeletonType {
  contentTypeId: 'post';
  fields: Pick<IBlogPostFields, 'tags'>;
}

export async function getUniqueTags(): Promise<string[]> {
  try {
    const response = await contentfulClient.getEntries<ITagSkeleton>({
      content_type: 'post',
      select: ['fields.tags'],
    });

    const tags = new Set<string>();
    response.items.forEach(entry => {
      if (Array.isArray(entry.fields.tags)) {
        const entryTags: string[] = entry.fields.tags;
        entryTags.forEach((tag: string) => tags.add(tag));
      }
    });
    return Array.from(tags);
  } catch (error) {
    console.error('Error fetching unique tags from Contentful:', error);
    return [];
  }
}
