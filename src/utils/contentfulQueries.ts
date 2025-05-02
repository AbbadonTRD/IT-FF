
import { executeGraphQLQuery } from '@/lib/contentful';
import { BlogPost } from '@/types/contentful';
import { transformBlogPostEntry } from '@/services/contentfulService';

// GraphQL query to fetch a blog post by ID
export const getBlogPostByIdGraphQL = async (id: string): Promise<BlogPost | null> => {
  try {
    const query = `
      query blogPostEntryQuery {
        blogPost(id: "${id}") {
          sys {
            id
          }
          title
          slug
          excerpt
          date
          readTime
          author
          category
          featured
          content {
            ... on paragraph {
              sys {
                contentType {
                  sys {
                    id
                  }
                }
              }
              text
            }
            ... on heading {
              sys {
                contentType {
                  sys {
                    id
                  }
                }
              }
              text
            }
            ... on list {
              sys {
                contentType {
                  sys {
                    id
                  }
                }
              }
              items
            }
            ... on quote {
              sys {
                contentType {
                  sys {
                    id
                  }
                }
              }
              text
              author
            }
          }
          featuredImage {
            url
            title
            description
            width
            height
          }
        }
      }
    `;

    const result = await executeGraphQLQuery(query);
    
    if (!result.data || !result.data.blogPost) {
      return null;
    }
    
    // Transform GraphQL response to BlogPost format
    const blogPostData = result.data.blogPost;
    
    return {
      id: blogPostData.sys.id,
      title: blogPostData.title || '',
      slug: blogPostData.slug || '',
      excerpt: blogPostData.excerpt || '',
      date: blogPostData.date || '',
      readTime: blogPostData.readTime || '',
      author: blogPostData.author || '',
      category: blogPostData.category || '',
      imageSrc: blogPostData.featuredImage?.url ? `https:${blogPostData.featuredImage.url}` : 'https://via.placeholder.com/800x400',
      featured: Boolean(blogPostData.featured),
      relatedPosts: [],
      content: Array.isArray(blogPostData.content) 
        ? blogPostData.content.map(section => ({
            type: section.sys.contentType.sys.id,
            text: section.text || '',
            items: Array.isArray(section.items) ? section.items : [],
            author: section.author || ''
          }))
        : []
    };
    
  } catch (error) {
    console.error(`Error fetching blog post with ID "${id}" using GraphQL:`, error);
    return null;
  }
};
