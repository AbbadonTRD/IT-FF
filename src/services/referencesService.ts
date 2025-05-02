
import { contentfulClient } from '@/lib/contentful';
import {
  TestimonialEntry,
  Testimonial,
  TestimonialSkeleton,
  CaseStudyEntry,
  CaseStudy,
  CaseStudySkeleton,
  ContentfulAsset
} from '@/types/contentful';

// Transform Contentful testimonial entry to our Testimonial format
const transformTestimonialEntry = (entry: TestimonialEntry): Testimonial => {
  const fields = entry.fields;
  
  // Default empty string or appropriate fallback for each field
  const name = typeof fields.name === 'string' ? fields.name : '';
  const position = typeof fields.position === 'string' ? fields.position : '';
  const company = typeof fields.company === 'string' ? fields.company : '';
  const testimonial = typeof fields.testimonial === 'string' ? fields.testimonial : '';
  const rating = typeof fields.rating === 'number' ? fields.rating : 5;
  
  // Handle image URL safely with proper type checking
  let imageSrc = 'https://randomuser.me/api/portraits/lego/1.jpg'; // Default image
  
  if (fields.image) {
    const asset = fields.image as unknown as ContentfulAsset;
    
    if (asset.fields && asset.fields.file && asset.fields.file.url) {
      imageSrc = `https:${asset.fields.file.url}`;
    }
  }
  
  return {
    id: entry.sys.id,
    name,
    position,
    company,
    testimonial,
    rating,
    imageSrc
  };
};

// Transform Contentful case study entry to our CaseStudy format
const transformCaseStudyEntry = (entry: CaseStudyEntry): CaseStudy => {
  const fields = entry.fields;
  
  // Default empty string or appropriate fallback for each field
  const title = typeof fields.title === 'string' ? fields.title : '';
  const description = typeof fields.description === 'string' ? fields.description : '';
  const tags = Array.isArray(fields.tags) ? fields.tags : [];
  const readMoreLink = typeof fields.readMoreUrl === 'string' ? fields.readMoreUrl : '#';
  
  // Handle image URL safely with proper type checking
  let imageSrc = 'https://via.placeholder.com/800x400';
  
  if (fields.image) {
    const asset = fields.image as unknown as ContentfulAsset;
    
    if (asset.fields && asset.fields.file && asset.fields.file.url) {
      imageSrc = `https:${asset.fields.file.url}`;
    }
  }
  
  return {
    id: entry.sys.id,
    title,
    description,
    imageSrc,
    tags,
    readMoreLink
  };
};

// Get all testimonials
export const getAllTestimonials = async (): Promise<Testimonial[]> => {
  try {
    const response = await contentfulClient.getEntries<TestimonialSkeleton>({
      content_type: 'testimonial',
      order: ['-sys.createdAt'],
    });
    
    return response.items.map(entry => transformTestimonialEntry(entry as TestimonialEntry));
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return [];
  }
};

// Get all case studies
export const getAllCaseStudies = async (): Promise<CaseStudy[]> => {
  try {
    const response = await contentfulClient.getEntries<CaseStudySkeleton>({
      content_type: 'caseStudy',
      order: ['-sys.createdAt'],
    });
    
    return response.items.map(entry => transformCaseStudyEntry(entry as CaseStudyEntry));
  } catch (error) {
    console.error('Error fetching case studies:', error);
    return [];
  }
};
