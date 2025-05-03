
import { createClient } from 'contentful';

// Use environment variables if available, fallback to default values
const SPACE_ID = import.meta.env.VITE_CONTENTFUL_SPACE_ID || 'your-space-id';
const ACCESS_TOKEN = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN || 'your-access-token';
const ENVIRONMENT = import.meta.env.VITE_CONTENTFUL_ENVIRONMENT || 'master';

// Create a single instance of the Contentful client to use across the application
export const contentfulClient = createClient({
  space: SPACE_ID,
  accessToken: ACCESS_TOKEN,
  environment: ENVIRONMENT,
});

// Content type IDs
export const CONTENT_TYPE_BLOG_POST = 'blogPost';
export const CONTENT_TYPE_TESTIMONIAL = 'testimonial';
export const CONTENT_TYPE_CASE_STUDY = 'caseStudy';

// GraphQL client for more complex queries
export const executeGraphQLQuery = async (query: string, variables = {}) => {
  try {
    const response = await fetch(
      `https://graphql.contentful.com/content/v1/spaces/${SPACE_ID}/environments/${ENVIRONMENT}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify({ query, variables }),
      }
    );

    if (!response.ok) {
      throw new Error(`GraphQL request failed: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error executing GraphQL query:', error);
    throw error;
  }
};
