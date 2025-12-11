import { createClient, Entry, Asset } from 'contentful';
import { Document } from '@contentful/rich-text-types'; // Import Document for Rich Text

const contentfulClient = createClient({
  space: process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID!,
  accessToken: process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN!,
});

// Define the fields of your Contentful 'blogPost' content type
export interface BlogFields {
  title: string;
  slug: string;
  author: string;
  content: Document; // Contentful Rich Text field
  thumbnail?: Asset;
  categories?: string[];
  tags?: string[];
  excerpt?: string;
}

// Define the BlogPost entry skeleton
export interface BlogPostSkeleton {
  contentTypeId: 'post'; // The API identifier for your content type
  fields: BlogFields;
}

// The actual BlogPost type returned by Contentful, an Entry of our skeleton
export type BlogPost = Entry<BlogPostSkeleton>;

interface GetBlogPostsOptions {
  limit?: number;
  skip?: number;
  query?: string; // Add query parameter for search
  categories?: string[]; // Add categories for filtering
  tags?: string[]; // Add tags for filtering
}

export async function getBlogPosts(options?: GetBlogPostsOptions): Promise<{ items: BlogPost[]; total: number }> {
  const { query, categories, tags, ...contentfulOptions } = options || {};

  // const searchFilter = query ? { 'fields.title[match]': query, 'fields.excerpt[match]': query } : {};
  // const categoryFilter = categories && categories.length > 0 ? { 'fields.categories[in]': categories.join(',') } : {};
  // const tagFilter = tags && tags.length > 0 ? { 'fields.tags[in]': tags.join(',') } : {};

  try {
    const response = await contentfulClient.getEntries<BlogPostSkeleton>({
      content_type: 'post', // Use the content type ID from the skeleton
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
    const response = await contentfulClient.getEntries<BlogPostSkeleton>({
      content_type: 'post',
      limit: 1,
      ['fields.slug' as keyof BlogFields]: slug,
    });
    return response.items[0] || null;
  } catch {
    // console.error('Error fetching blog post by slug from Contentful:', error);
    return null;
  }
}

// export async function getFeaturedBlogPost(): Promise<BlogPost | null> {
//   try {
//     const response = await contentfulClient.getEntries<BlogPostSkeleton>({
//       content_type: 'post',
//       limit: 1,
//       'fields.isFeatured': true, // Assuming this field exists and is boolean
//     });
//     return response.items[0] || null;
//   } catch (error) {
//     console.error('Error fetching featured blog post from Contentful:', error);
//     return null;
//   }
// }

export async function getUniqueCategories(): Promise<string[]> {
  try {
    const response = await contentfulClient.getEntries<BlogPostSkeleton>({
      content_type: 'post',
      select: ['fields.categories'],
      limit: 1000,
    });

    const categories = new Set<string>();
    response.items.forEach(item => {
      // Guard against possibly undefined or unexpected types for categories.
      if (!item.fields) {
        return; // Skip if fields are undefined
      }
      const catList = item.fields.categories;
      if (catList && Array.isArray(catList)) {
        (catList as string[]).forEach((cat) => {
          if (typeof cat === 'string') {
            categories.add(cat);
          }
        });
      }
    });
    return Array.from(categories);
  } catch {
    console.error('Error fetching unique categories from Contentful:', error);
    return [];
  }
}

export async function getUniqueTags(): Promise<string[]> {
  try {
    const response = await contentfulClient.getEntries<BlogPostSkeleton>({
      content_type: 'post',
      select: ['fields.tags'],
      limit: 1000,
    });

    const tags = new Set<string>();
    response.items.forEach(item => {
      // Guard against possibly undefined or unexpected types for tags.
      if (!item.fields) {
        return; // Skip if fields are undefined
      }
      const tagList = item.fields.tags;
      if (tagList && Array.isArray(tagList)) {
        (tagList as string[]).forEach((tag) => {
          if (typeof tag === 'string') {
            tags.add(tag);
          }
        });
      }
    });
    return Array.from(tags);
  } catch {
    console.error('Error fetching unique tags from Contentful:', error);
    return [];
  }
}
