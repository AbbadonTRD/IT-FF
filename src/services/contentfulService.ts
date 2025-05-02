
import { createClient } from 'contentful';
import { BlogPostEntry, BlogPost, BlogPostSkeleton, ContentSection } from '@/types/contentful';

// Initialize Contentful client
const client = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID || 'your-space-id',
  accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN || 'your-access-token',
  environment: import.meta.env.VITE_CONTENTFUL_ENVIRONMENT || 'master',
});

// Transform Contentful content sections to our expected format
const transformContentSections = (contentSections: ContentSection[] = []): any[] => {
  return contentSections.map(section => {
    if (!section?.sys?.contentType?.sys?.id) {
      return {};
    }
    
    const contentType = section.sys.contentType.sys.id;
    return {
      type: contentType,
      text: section.fields?.text || '',
      items: section.fields?.items || [],
      author: section.fields?.author || ''
    };
  });
};

// Transform Contentful blog entry to our BlogPost format
const transformBlogPostEntry = (entry: BlogPostEntry): BlogPost => {
  const fields = entry.fields;
  
  return {
    id: entry.sys.id,
    title: fields.title || '',
    slug: fields.slug || '',
    excerpt: fields.excerpt || '',
    date: fields.date || '',
    readTime: fields.readTime || '',
    author: fields.author || '',
    category: fields.category || '',
    imageSrc: fields.featuredImage?.fields?.file?.url 
      ? `https:${fields.featuredImage.fields.file.url}` 
      : 'https://via.placeholder.com/800x400',
    featured: Boolean(fields.featured),
    relatedPosts: Array.isArray(fields.relatedPosts) ? fields.relatedPosts : [],
    content: Array.isArray(fields.content) ? transformContentSections(fields.content) : [],
  };
};

// Get all blog posts
export const getAllBlogPosts = async (): Promise<BlogPost[]> => {
  try {
    const response = await client.getEntries<BlogPostSkeleton>({
      content_type: 'blogPost',
      order: ['-fields.date'],
    });
    
    return response.items.map(transformBlogPostEntry);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
};

// Get blog post by slug
export const getBlogPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  try {
    const response = await client.getEntries<BlogPostSkeleton>({
      content_type: 'blogPost',
      'fields.slug': slug,
      limit: 1,
    });
    
    if (response.items.length === 0) {
      return null;
    }
    
    return transformBlogPostEntry(response.items[0]);
  } catch (error) {
    console.error(`Error fetching blog post with slug "${slug}":`, error);
    return null;
  }
};
