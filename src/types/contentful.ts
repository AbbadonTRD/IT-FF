
import { Asset, Entry } from 'contentful';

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
  relatedPosts?: string[];
}

export interface BlogPostSkeleton {
  contentTypeId: "blogPost";
  fields: BlogPostFields;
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

// Define proper Asset types for Contentful
export interface ContentfulAsset {
  fields: {
    file: {
      url: string;
      details?: {
        size: number;
        image?: {
          width: number;
          height: number;
        }
      };
      fileName?: string;
      contentType?: string;
    };
    title?: string;
    description?: string;
  };
}

export type BlogPostEntry = Entry<BlogPostSkeleton>;

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  imageSrc: string;
  featured?: boolean;
  relatedPosts?: string[];
  content: {
    type: "paragraph" | "heading" | "list" | "quote";
    text?: string;
    items?: string[];
    author?: string;
  }[];
}

// Testimonial interfaces for References page
export interface TestimonialFields {
  name: string;
  position: string;
  company: string;
  testimonial: string;
  rating: number;
  image: Asset;
}

export interface TestimonialSkeleton {
  contentTypeId: "testimonial";
  fields: TestimonialFields;
}

export type TestimonialEntry = Entry<TestimonialSkeleton>;

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  testimonial: string;
  rating: number;
  imageSrc: string;
}

// Case Study interfaces for References page
export interface CaseStudyFields {
  title: string;
  description: string;
  image: Asset;
  tags: string[];
  readMoreUrl: string;
}

export interface CaseStudySkeleton {
  contentTypeId: "caseStudy";
  fields: CaseStudyFields;
}

export type CaseStudyEntry = Entry<CaseStudySkeleton>;

export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  tags: string[];
  readMoreLink: string;
}
