
import { contentfulClient, CONTENT_TYPE_BLOG_POST } from '@/lib/contentful';
import { BlogPostFields, BlogPostEntry } from '@/types/contentful';
import { BlogPostContent } from '@/utils/blogUtils';

export async function getAllBlogPosts() {
  try {
    const response = await contentfulClient.getEntries<BlogPostFields>({
      content_type: CONTENT_TYPE_BLOG_POST,
      order: '-fields.date',
    });

    return response.items.map(mapContentfulBlogPost);
  } catch (error) {
    console.error('Error fetching blog posts from Contentful:', error);
    throw error;
  }
}

export async function getBlogPostBySlug(slug: string) {
  try {
    const response = await contentfulClient.getEntries<BlogPostFields>({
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
    throw error;
  }
}

function mapContentfulBlogPost(entry: BlogPostEntry) {
  const { fields } = entry;
  
  return {
    id: fields.slug,
    title: fields.title,
    excerpt: fields.excerpt,
    date: fields.date,
    readTime: fields.readTime,
    author: fields.author,
    category: fields.category,
    imageSrc: fields.featuredImage?.fields?.file?.url 
      ? `https:${fields.featuredImage.fields.file.url}` 
      : '',
    featured: fields.featured || false,
    content: mapContentSections(fields.content),
    relatedPosts: fields.relatedPosts 
      ? fields.relatedPosts.map(post => post.fields.slug) 
      : []
  };
}

function mapContentSections(contentSections: any[]): BlogPostContent[] {
  if (!contentSections || !Array.isArray(contentSections)) {
    return [];
  }
  
  return contentSections.map(section => {
    const contentType = section.sys.contentType.sys.id;
    
    return {
      type: contentType,
      text: section.fields.text,
      items: section.fields.items || undefined,
      author: section.fields.author || undefined
    };
  });
}
