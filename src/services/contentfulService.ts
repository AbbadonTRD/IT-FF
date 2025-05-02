
import { contentfulClient } from '@/lib/contentful';
import { 
  BlogPostEntry, 
  BlogPost, 
  BlogPostSkeleton, 
  ContentSection,
  ContentfulAsset
} from '@/types/contentful';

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
// Export this function so it can be used in contentfulQueries.ts
export const transformBlogPostEntry = (entry: BlogPostEntry): BlogPost => {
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
  
  // Use the proper ContentfulAsset type for safe property access
  if (fields.featuredImage) {
    const asset = fields.featuredImage as unknown as ContentfulAsset;
    
    if (asset.fields && asset.fields.file && asset.fields.file.url) {
      imageSrc = `https:${asset.fields.file.url}`;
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
    const response = await contentfulClient.getEntries<BlogPostSkeleton>({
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
    // Fix the query parameter format - use 'fields.slug' instead of ''fields.slug''
    const response = await contentfulClient.getEntries<BlogPostSkeleton>({
      content_type: 'blogPost',
      'fields.slug': slug, // Corrected format for the query parameter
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

// Get blog post by ID
export const getBlogPostById = async (id: string): Promise<BlogPost | null> => {
  try {
    const entry = await contentfulClient.getEntry<BlogPostSkeleton>(id);
    return transformBlogPostEntry(entry as BlogPostEntry);
  } catch (error) {
    console.error(`Error fetching blog post with ID "${id}":`, error);
    return null;
  }
};
