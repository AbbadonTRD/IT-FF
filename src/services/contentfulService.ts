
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
    
    // Ensure fields exists and has appropriate properties with proper types
    const fields = section.fields || {};
    return {
      type: contentType,
      text: typeof fields.text === 'string' ? fields.text : '',
      items: Array.isArray(fields.items) ? fields.items : [],
      author: typeof fields.author === 'string' ? fields.author : ''
    };
  });
};

// Transform Contentful blog entry to our BlogPost format
const transformBlogPostEntry = (entry: BlogPostEntry): BlogPost => {
  const fields = entry.fields;
  
  // Default empty string or appropriate fallback for each field
  const title = typeof fields.title === 'string' ? fields.title : '';
  const slug = typeof fields.slug === 'string' ? fields.slug : '';
  const excerpt = typeof fields.excerpt === 'string' ? fields.excerpt : '';
  const date = typeof fields.date === 'string' ? fields.date : '';
  const readTime = typeof fields.readTime === 'string' ? fields.readTime : '';
  const author = typeof fields.author === 'string' ? fields.author : '';
  const category = typeof fields.category === 'string' ? fields.category : '';
  
  // Handle image URL safely with proper type checking
  let imageSrc = 'https://via.placeholder.com/800x400';
  
  // Safely access the featuredImage nested properties with proper type assertions
  if (fields.featuredImage && 
      typeof fields.featuredImage === 'object' &&
      'fields' in fields.featuredImage) {
    
    const imageFields = fields.featuredImage.fields;
    
    if (imageFields && 
        typeof imageFields === 'object' &&
        'file' in imageFields) {
      
      // Type assertion to access file properties safely
      const fileObject = imageFields.file;
      
      if (fileObject && 
          typeof fileObject === 'object' && 
          'url' in fileObject && 
          typeof fileObject.url === 'string') {
        imageSrc = `https:${fileObject.url}`;
      }
    }
  }
  
  return {
    id: entry.sys.id,
    title,
    slug,
    excerpt,
    date,
    readTime,
    author,
    category,
    imageSrc,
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
      order: ['-sys.createdAt'], // Fixed ordering to use valid field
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
      'fields.slug': slug, // Correct format for the query parameter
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
