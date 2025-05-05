
import GhostContentAPI from "@tryghost/content-api";

// Use environment variables if available, fallback to default values
const API_URL = import.meta.env.VITE_GHOST_API_URL || 'https://srv814005.hstgr.cloud';
const CONTENT_API_KEY = import.meta.env.VITE_GHOST_CONTENT_API_KEY || '9e587393b9915cdd46f5de83d7';

// Log configuration at startup
console.log('Ghost CMS Configuration:', { 
  url: API_URL,
  key: CONTENT_API_KEY ? '****' + CONTENT_API_KEY.substring(CONTENT_API_KEY.length - 4) : 'Missing'
});

// Create a single instance of the Ghost client to use across the application
export const ghostClient = new GhostContentAPI({
  url: API_URL,
  key: CONTENT_API_KEY,
  version: 'v5.0'
});

// Add request logging wrapper for debugging
const originalBrowse = ghostClient.posts.browse;
ghostClient.posts.browse = async function(...args: any[]) {
  console.log('Ghost API request (browse):', JSON.stringify(args));
  try {
    const result = await originalBrowse.apply(this, args);
    console.log(`Ghost API response (browse): ${result?.length || 0} posts found`);
    return result;
  } catch (error) {
    console.error('Ghost API error (browse):', error);
    throw error;
  }
};

const originalRead = ghostClient.posts.read;
ghostClient.posts.read = async function(...args: any[]) {
  console.log('Ghost API request (read):', JSON.stringify(args));
  try {
    const result = await originalRead.apply(this, args);
    console.log('Ghost API response (read):', result ? `Post found: ${result.slug}` : 'No post found');
    return result;
  } catch (error) {
    console.error('Ghost API error (read):', error);
    throw error;
  }
};

// Supported content types
export const CONTENT_TYPE_POST = 'post';
export const CONTENT_TYPE_PAGE = 'page';
export const CONTENT_TYPE_TAG = 'tag';
export const CONTENT_TYPE_AUTHOR = 'author';
