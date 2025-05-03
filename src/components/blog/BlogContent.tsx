
import React from "react";

interface BlogPostContentItem {
  type: "paragraph" | "heading" | "list" | "quote";
  text?: string;
  items?: string[];
  author?: string;
}

interface BlogContentProps {
  content: BlogPostContentItem[];
}

const BlogContent: React.FC<BlogContentProps> = ({ content }) => {
  // Check if the content is from Ghost (single HTML content)
  if (content.length === 1 && content[0].type === "paragraph" && content[0].text?.includes("<")) {
    return (
      <div 
        className="prose prose-invert dark:prose-invert max-w-none ghostContent"
        dangerouslySetInnerHTML={{ __html: content[0].text || '' }}
      />
    );
  }

  // Default rendering for Contentful structured content format
  return (
    <div className="prose prose-invert dark:prose-invert max-w-none">
      {content.map((section, index) => {
        if (section.type === "paragraph") {
          return <p key={index} className="text-foreground mb-6">{section.text}</p>;
        } else if (section.type === "heading") {
          return <h2 key={index} className="text-2xl font-bold text-foreground mt-10 mb-4">{section.text}</h2>;
        } else if (section.type === "list") {
          return (
            <div key={index} className="mb-6">
              {section.text && <p className="text-foreground mb-2">{section.text}</p>}
              <ul className="list-disc pl-6 text-muted-foreground">
                {section.items?.map((item, itemIndex) => (
                  <li key={itemIndex} className="mb-2">{item}</li>
                ))}
              </ul>
            </div>
          );
        } else if (section.type === "quote") {
          return (
            <blockquote key={index} className="border-l-4 border-blue-500 pl-4 italic my-6">
              <p className="text-foreground mb-2">"{section.text}"</p>
              {section.author && (
                <footer className="text-sm text-muted-foreground">— {section.author}</footer>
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
