import React, { useState, FC } from "react";
import { Copy } from "lucide-react";

type Props = {
  suggestion: string;
  index: number;
};

const SuggestionCard: FC<Props> = ({ suggestion, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(suggestion);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-lg p-4 hover:border-purple-400/30 transition-colors">
      <div className="flex justify-between items-start mb-3">
        <span className="text-purple-400 font-medium text-sm">
          Sugestão {index}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors text-sm"
        >
          <Copy className="w-4 h-4" />
          <span>{copied ? "Copied!" : "Copy"}</span>
        </button>
      </div>
      <p className="text-gray-300 leading-relaxed">{suggestion}</p>
    </div>
  );
};

export default SuggestionCard;
