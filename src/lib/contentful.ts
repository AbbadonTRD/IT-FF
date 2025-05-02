
import { createClient } from 'contentful';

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
