
import React from "react";

interface FeaturedImageProps {
  src: string;
  alt: string;
}

const FeaturedImage: React.FC<FeaturedImageProps> = ({ src, alt }) => {
  return (
    <div className="mb-10 rounded-lg overflow-hidden">
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-auto"
      />
    </div>
  );
};

export default FeaturedImage;
