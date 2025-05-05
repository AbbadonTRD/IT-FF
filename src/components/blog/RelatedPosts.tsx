
import React from "react";
import { Link } from "react-router-dom";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  imageSrc: string;
  featured?: boolean;
}

interface RelatedPostsProps {
  posts: BlogPost[];
  ids: string[];
}

const RelatedPosts: React.FC<RelatedPostsProps> = ({ posts, ids }) => {
  console.log('Related posts rendering:', { 
    postsCount: posts?.length, 
    idsCount: ids?.length,
    postIds: posts?.map(p => p.id).join(', ')
  });
  
  // Safe check for empty data
  if (!posts || posts.length === 0) {
    console.log('No related posts to display');
    return null;
  }

  return (
    <div className="mt-16">
      <h3 className="text-xl font-bold text-white mb-6">Related Articles</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, index) => (
          <div key={post.id || index} className="glassmorphism overflow-hidden card-hover">
            <Link to={`/blog/${post.slug}`} className="block">
              <div className="p-6">
                <h4 className="text-lg font-medium text-white mb-2 hover:text-psyco-green-light transition-colors break-words">
                  {post.title}
                </h4>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedPosts;
