
import React from "react";
import BlogPost from "@/components/BlogPost";

interface BlogPost {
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
}

interface BlogPostsListProps {
  posts: BlogPost[];
}

const BlogPostsList = ({ posts }: BlogPostsListProps) => {
  console.log('BlogPostsList rendering with', posts?.length || 0, 'posts');
  
  // If posts is undefined, return a loading state
  if (posts === undefined) {
    return (
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <p>Loading posts...</p>
          </div>
        </div>
      </section>
    );
  }
  
  // Check if posts array is empty
  const noPosts = !posts || posts.length === 0;
  
  return (
    <section className="py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {!noPosts ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <BlogPost
                key={post.id || index}
                {...post}
                className={`animate-fade-in ${post.featured ? "md:col-span-2" : ""}`}
                style={{ animationDelay: `${index * 100}ms` }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl text-foreground mb-2">Keine Beiträge gefunden</h3>
            <p className="text-muted-foreground">Versuchen Sie, Ihre Such- oder Kategoriefilter anzupassen</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogPostsList;
