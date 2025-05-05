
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
    const posts = await ghostClient.posts.browse({
      limit: 'all',
      include: ['tags', 'authors'],
      filter: 'tag:-career' // Exclude posts with career tag
    });
    
    return posts.map(transformGhostPost);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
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
    
    const transformedPost = transformGhostPost(post);
    
    // Fetch related posts based on primary tag
    if (post.primary_tag) {
      try {
        const relatedPosts = await ghostClient.posts.browse({
          filter: `tag:${post.primary_tag.slug}+id:-${post.id}+tag:-career`, // Same tag but not the current post and not career
          limit: 3,
          include: ['tags', 'authors']
        });
        
        transformedPost.relatedPosts = relatedPosts.map(related => related.id);
      } catch (err) {
        console.error('Error fetching related posts:', err);
      }
    }
    
    return transformedPost;
  } catch (error) {
    console.error(`Error fetching blog post with slug "${slug}":`, error);
    return null;
  }
};

// Get blog post by ID
export const getBlogPostById = async (id: string): Promise<BlogPost | null> => {
  try {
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
    return await ghostClient.tags.browse({
      limit: 'all'
    });
  } catch (error) {
    console.error('Error fetching tags:', error);
    return [];
  }
};

// Get posts by tag
export const getPostsByTag = async (tag: string): Promise<BlogPost[]> => {
  try {
    const posts = await ghostClient.posts.browse({
      filter: `tag:${tag}+tag:-career`,
      include: ['tags', 'authors']
    });
    
    return posts.map(transformGhostPost);
  } catch (error) {
    console.error(`Error fetching posts with tag "${tag}":`, error);
    return [];
  }
};

// ---- Career specific functions ----

// Transform Ghost post to Job listing format
export const transformGhostPostToJob = (post: any): any => {
  return {
    id: post.id,
    title: post.title || '',
    slug: post.slug || '',
    excerpt: post.excerpt || post.meta_description || '',
    date: post.published_at ? new Date(post.published_at).toLocaleDateString('de-DE') : '',
    location: post.primary_tag?.name || 'Frauenfeld',
    department: post.tags?.find((tag: any) => tag.name !== 'career')?.name || 'Allgemein',
    imageSrc: post.feature_image || 'https://via.placeholder.com/800x400',
    featured: post.featured || false,
    content: post.html || '',
  };
};

// Get all career posts
export const getAllCareerPosts = async () => {
  try {
    const posts = await ghostClient.posts.browse({
      limit: 'all',
      include: ['tags', 'authors'],
      filter: 'tag:career' // Only get posts with career tag
    });
    
    return posts.map(transformGhostPostToJob);
  } catch (error) {
    console.error('Error fetching career posts:', error);
    return [];
  }
};

// Get career post by slug
export const getCareerPostBySlug = async (slug: string) => {
  try {
    console.log('Fetching career post by slug:', slug);
    const post = await ghostClient.posts.read({
      slug: slug
    }, {
      include: ['tags', 'authors']
    });
    
    if (!post) {
      console.log('Career post not found for slug:', slug);
      return null;
    }
    
    // Check if it has the career tag
    const isCareerPost = post.tags?.some((tag: any) => tag.slug === 'career');
    if (!isCareerPost) {
      console.log('Post is not a career post:', slug);
      return null;
    }
    
    return transformGhostPostToJob(post);
  } catch (error) {
    console.error(`Error fetching career post with slug "${slug}":`, error);
    return null;
  }
};
