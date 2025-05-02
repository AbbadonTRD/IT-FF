
import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getBlogPostById } from "@/utils/blogUtils";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogContent from "@/components/blog/BlogContent";
import RelatedPosts from "@/components/blog/RelatedPosts";
import ShareSection from "@/components/blog/ShareSection";
import FeaturedImage from "@/components/blog/FeaturedImage";

const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = id ? getBlogPostById(id) : undefined;
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  
  if (!post) {
    return (
      <div className="pt-32 pb-16 px-6 md:px-12 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Blog post not found</h1>
        <Link to="/blog" className="text-psyco-green-DEFAULT hover:text-psyco-green-light">
          Return to blog
        </Link>
      </div>
    );
  }

  // Get related posts data
  const relatedPosts = post.relatedPosts
    .map(relId => getBlogPostById(relId))
    .filter(p => p !== undefined) as any[];

  return (
    <div className="pt-32 pb-16">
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
        
        {post.relatedPosts && post.relatedPosts.length > 0 && (
          <RelatedPosts posts={relatedPosts} ids={post.relatedPosts} />
        )}
      </article>
    </div>
  );
};

export default BlogDetail;
