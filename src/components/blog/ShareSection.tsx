
import React from "react";
import { Share2 } from "lucide-react";

const ShareSection: React.FC = () => {
  return (
    <div className="mt-12 pt-6 border-t border-gray-800">
      <div className="flex items-center">
        <span className="text-gray-400 mr-4">Share this article:</span>
        <div className="flex space-x-3">
          <button className="text-gray-400 hover:text-psyco-green-DEFAULT transition-colors">
            <Share2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareSection;
