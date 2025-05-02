
import React from "react";
import { Calendar, Clock, User } from "lucide-react";

interface BlogHeaderProps {
  title: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
}

const BlogHeader: React.FC<BlogHeaderProps> = ({
  title,
  date,
  readTime,
  author,
  category
}) => {
  return (
    <header className="mb-8">
      <div className="mb-4">
        <span className="bg-psyco-green-DEFAULT px-3 py-1 text-xs font-medium text-white rounded-full">
          {category}
        </span>
      </div>
      
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
        {title}
      </h1>
      
      <div className="flex flex-wrap items-center text-sm text-gray-400 gap-4 md:gap-6">
        <div className="flex items-center">
          <Calendar className="h-4 w-4 mr-2" />
          <span>{date}</span>
        </div>
        <div className="flex items-center">
          <Clock className="h-4 w-4 mr-2" />
          <span>{readTime}</span>
        </div>
        <div className="flex items-center">
          <User className="h-4 w-4 mr-2" />
          <span>{author}</span>
        </div>
      </div>
    </header>
  );
};

export default BlogHeader;
