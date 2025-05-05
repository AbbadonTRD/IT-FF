
import { ghostClient } from '@/lib/ghost';
import { BlogPost } from '@/types/contentful';

// Transform Ghost post to our BlogPost format
export const transformGhostPost = (post: any): BlogPost => {
  console.log('Transforming Ghost post:', post.id, post.slug);
  
  return {
    id: post.id,
    title: post.title || '',
    slug: post.slug || '',
    excerpt: post.excerpt || post.meta_description || '',
    date: post.published_at ? new Date(post.published_at).toLocaleDateString('de-DE') : '',
    readTime: post.reading_time ? `${post.reading_time} min` : '',
    author: post.primary_author?.name || '',
    category: post.primary_tag?.name || 'Allgemein',
    imageSrc: post.feature_image || 'https://via.placeholder.com/800x400',
    featured: post.featured || false,
    relatedPosts: [],
    content: [{
      type: 'paragraph',
      text: post.html || ''
    }],
  };
};

// Get all blog posts
export const getAllBlogPosts = async (): Promise<BlogPost[]> => {
  try {
    console.log('Fetching all blog posts...');
    const posts = await ghostClient.posts.browse({
      limit: 'all',
      include: ['tags', 'authors'],
    });
    
    console.log(`Retrieved ${posts.length} posts from Ghost`);
    
    if (posts.length === 0) {
      console.warn('WARNING: No posts returned from Ghost API');
    } else {
      console.log('First post title:', posts[0].title);
    }
    
    return posts.map(transformGhostPost);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    
    // More detailed error logging
    if (error instanceof Error) {
      console.error(`Error type: ${error.name}, Message: ${error.message}`);
      console.error('Stack trace:', error.stack);
    }
    
    // Return empty array instead of throwing
    return [];
  }
};

// Get blog post by slug
export const getBlogPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  try {
    console.log('Fetching post by slug:', slug);
    const post = await ghostClient.posts.read({
      slug: slug
    }, {
      include: ['tags', 'authors']
    });
    
    if (!post) {
      console.log('Post not found for slug:', slug);
      return null;
    }
    
    console.log('Post found:', post.id, post.title);
    const transformedPost = transformGhostPost(post);
    
    // Fetch related posts based on primary tag
    if (post.primary_tag) {
      try {
        console.log(`Fetching related posts for tag: ${post.primary_tag.slug}`);
        const relatedPosts = await ghostClient.posts.browse({
          filter: `tag:${post.primary_tag.slug}+id:-${post.id}`, // Same tag but not the current post
          limit: 3,
          include: ['tags', 'authors']
        });
        
        console.log(`Found ${relatedPosts.length} related posts`);
        transformedPost.relatedPosts = relatedPosts.map(related => related.id);
        console.log('Related post IDs:', transformedPost.relatedPosts);
      } catch (err) {
        console.error('Error fetching related posts:', err);
      }
    }
    
    return transformedPost;
  } catch (error) {
    console.error(`Error fetching blog post with slug "${slug}":`, error);
    
    // More detailed error logging
    if (error instanceof Error) {
      console.error(`Error type: ${error.name}, Message: ${error.message}`);
      console.error('Stack trace:', error.stack);
    }
    
    return null;
  }
};

// Get blog post by ID
export const getBlogPostById = async (id: string): Promise<BlogPost | null> => {
  try {
    console.log('Fetching post by ID:', id);
    const post = await ghostClient.posts.read({
      id: id
    }, {
      include: ['tags', 'authors']
    });
    
    return transformGhostPost(post);
  } catch (error) {
    console.error(`Error fetching blog post with ID "${id}":`, error);
    return null;
  }
};

// Get all tags
export const getAllTags = async () => {
  try {
    console.log('Fetching all tags from Ghost...');
    const tags = await ghostClient.tags.browse({
      limit: 'all'
    });
    console.log(`Retrieved ${tags.length} tags from Ghost`);
    
    if (tags.length === 0) {
      console.warn('WARNING: No tags returned from Ghost API');
    } else {
      console.log('Sample tags:', tags.slice(0, 3).map(t => t.name).join(', '));
    }
    
    return tags;
  } catch (error) {
    console.error('Error fetching tags:', error);
    
    // More detailed error logging
    if (error instanceof Error) {
      console.error(`Error type: ${error.name}, Message: ${error.message}`);
      console.error('Stack trace:', error.stack);
    }
    
    return [];
  }
};

// Get posts by tag
export const getPostsByTag = async (tag: string): Promise<BlogPost[]> => {
  try {
    const posts = await ghostClient.posts.browse({
      filter: `tag:${tag}`,
      include: ['tags', 'authors']
    });
    
    return posts.map(transformGhostPost);
  } catch (error) {
    console.error(`Error fetching posts with tag "${tag}":`, error);
    return [];
  }
};
