
import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogContent from "@/components/blog/BlogContent";
import RelatedPosts from "@/components/blog/RelatedPosts";
import ShareSection from "@/components/blog/ShareSection";
import FeaturedImage from "@/components/blog/FeaturedImage";
import { useQuery } from "@tanstack/react-query";
import { getBlogPostBySlug, getAllBlogPosts } from "@/services/ghostService";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import SectionDivider from "@/components/SectionDivider";

const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const { data: post, isLoading: isLoadingPost, error: postError } = useQuery({
    queryKey: ['blogPost', slug],
    queryFn: () => getBlogPostBySlug(slug || ''),
    enabled: !!slug,
  });
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  
  useEffect(() => {
    if (postError) {
      console.error('Error fetching blog post:', postError);
      toast.error("Fehler beim Laden des Blog-Beitrags");
    }
  }, [postError]);

  const { data: allPosts } = useQuery({
    queryKey: ['blogPosts'],
    queryFn: getAllBlogPosts,
    enabled: !!(post?.relatedPosts && post.relatedPosts.length > 0)
  });

  // Log related posts data
  useEffect(() => {
    if (post?.relatedPosts) {
      console.log(`Related posts IDs: ${post.relatedPosts.join(', ')}`);
      console.log(`All posts available: ${allPosts ? allPosts.length : 0}`);
    }
  }, [post, allPosts]);

  const relatedPosts = React.useMemo(() => {
    if (!post?.relatedPosts || !allPosts) return [];
    
    const matched = post.relatedPosts
      .map(relId => allPosts.find(p => p.id === relId))
      .filter(Boolean);
    
    console.log(`Found ${matched.length} related posts matching IDs`);
    return matched;
  }, [post?.relatedPosts, allPosts]);

  if (isLoadingPost) {
    return (
      <div className="pt-32 pb-16 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <Link 
            to="/blog" 
            className="inline-flex items-center text-psyco-green-DEFAULT hover:text-psyco-green-light transition-colors mb-8"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to all articles
          </Link>
          
          <div className="mb-8">
            <Skeleton className="h-6 w-24 mb-4" />
            <Skeleton className="h-12 w-full mb-6" />
            <div className="flex flex-wrap gap-4">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          
          <Skeleton className="h-64 w-full rounded-lg mb-10" />
          
          <div className="space-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-32 pb-16 px-6 md:px-12 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Blog post not found</h1>
        <p className="mb-4 text-muted-foreground">The blog post you're looking for could not be found.</p>
        <Link to="/blog" className="text-psyco-green-DEFAULT hover:text-psyco-green-light">
          Return to blog
        </Link>
      </div>
    );
  }  return (
    <div className="pt-32 pb-16">
      <SectionDivider position="top" fillClass="fill-divider-color dark:fill-divider-color-dark" />
      
      {/* Back button */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 mb-8">
        <Link 
          to="/blog" 
          className="inline-flex items-center text-psyco-green-DEFAULT hover:text-psyco-green-light transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to all articles
        </Link>
      </div>
      
      {/* Article content */}
      <article className="max-w-4xl mx-auto px-6 md:px-12">
        <BlogHeader 
          title={post.title}
          date={post.date}
          readTime={post.readTime}
          author={post.author}
          category={post.category}
        />
        
        <FeaturedImage src={post.imageSrc} alt={post.title} />
        
        <BlogContent content={post.content} />
        
        <ShareSection />
        
        {relatedPosts.length > 0 && (
          <RelatedPosts posts={relatedPosts} ids={post.relatedPosts} />        )}      </article>
      
      <SectionDivider position="bottom" fillClass="fill-divider-color dark:fill-divider-color-dark" />
    </div>
  );
};

export default BlogDetail;
