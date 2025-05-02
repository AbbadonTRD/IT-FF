
import { createClient } from 'contentful';
import { BlogPost } from '@/components/blog/blogData';
import { BlogPostSkeleton } from '@/types/contentful';

// These values should be stored in a secure way in a production app
// For this example, we'll use these directly
const SPACE_ID = 'your-space-id';
const ACCESS_TOKEN = 'your-access-token';

export const contentfulClient = createClient({
  space: SPACE_ID,
  accessToken: ACCESS_TOKEN,
});

// Content type IDs
export const CONTENT_TYPE_BLOG_POST = 'blogPost';

// Get all blog posts
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const response = await contentfulClient.getEntries<BlogPostSkeleton>({
      content_type: CONTENT_TYPE_BLOG_POST,
      order: '-fields.date',
    });

    return response.items.map(mapContentfulBlogPost);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

// Get a single blog post by slug
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const response = await contentfulClient.getEntries<BlogPostSkeleton>({
      content_type: CONTENT_TYPE_BLOG_POST,
      'fields.slug': slug,
      limit: 1,
    });

    if (response.items.length === 0) {
      return null;
    }

    return mapContentfulBlogPost(response.items[0]);
  } catch (error) {
    console.error(`Error fetching blog post with slug ${slug}:`, error);
    return null;
  }
}

// Map Contentful data to our BlogPost model
function mapContentfulBlogPost(entry: any): BlogPost {
  const fields = entry.fields;
  
  return {
    id: entry.sys.id,
    slug: fields.slug as string,
    title: fields.title as string,
    excerpt: fields.excerpt as string,
    date: fields.date as string,
    readTime: fields.readTime as string,
    author: fields.author as string,
    category: fields.category as string,
    imageSrc: fields.featuredImage?.fields?.file?.url || '',
    imageAlt: fields.featuredImage?.fields?.title || fields.title,
    featured: fields.featured as boolean || false,
    content: fields.content || [],
    relatedPosts: fields.relatedPosts ? 
      fields.relatedPosts.map((post: any) => mapContentfulBlogPost(post)) : [],
  };
}
