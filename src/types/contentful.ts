
import { Asset, Entry, EntrySkeletonType } from 'contentful';

export interface BlogPostFields {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  featuredImage: Asset;
  content: ContentSection[];
  featured?: boolean;
  relatedPosts?: Entry<BlogPostFields>[];
}

export interface BlogPostSkeleton extends EntrySkeletonType {
  fields: BlogPostFields;
  contentTypeId: "blogPost";
}

export interface ContentSection {
  sys: {
    contentType: {
      sys: {
        id: 'paragraph' | 'heading' | 'list' | 'quote';
      }
    }
  };
  fields: {
    text?: string;
    items?: string[];
    author?: string;
  };
}

export type BlogPostEntry = Entry<BlogPostSkeleton>;
