
import React from "react";
import { BlogPostContent } from "@/utils/blogUtils";

interface BlogContentProps {
  content: BlogPostContent[];
}

const BlogContent: React.FC<BlogContentProps> = ({ content }) => {
  return (
    <div className="prose prose-invert max-w-none">
      {content.map((section, index) => {
        if (section.type === "paragraph") {
          return <p key={index} className="text-gray-300 mb-6">{section.text}</p>;
        } else if (section.type === "heading") {
          return <h2 key={index} className="text-2xl font-bold text-white mt-10 mb-4">{section.text}</h2>;
        } else if (section.type === "list") {
          return (
            <div key={index} className="mb-6">
              {section.text && <p className="text-gray-300 mb-2">{section.text}</p>}
              <ul className="list-disc pl-6 text-gray-300">
                {section.items?.map((item, itemIndex) => (
                  <li key={itemIndex} className="mb-2">{item}</li>
                ))}
              </ul>
            </div>
          );
        } else if (section.type === "quote") {
          return (
            <blockquote key={index} className="border-l-4 border-psyco-green-DEFAULT pl-4 italic my-6">
              <p className="text-gray-300 mb-2">"{section.text}"</p>
              {section.author && (
                <footer className="text-sm text-gray-400">— {section.author}</footer>
              )}
            </blockquote>
          );
        }
        return null;
      })}
    </div>
  );
};

export default BlogContent;
