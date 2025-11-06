
import React from 'react';

interface SuggestedPromptsProps {
  onPromptClick: (prompt: string) => void;
}

const prompts = [
  "حدثني عن ولادة النبي ﷺ ونشأته.",
  "صف لي شمائل النبي محمد ﷺ.",
  "ما هي أبرز أحداث الهجرة النبوية؟",
  "لخص لي أحداث غزوة بدر الكبرى."
];

const SuggestedPrompts: React.FC<SuggestedPromptsProps> = ({ onPromptClick }) => {
  return (
    <div className="mb-4 px-4 md:px-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {prompts.map((prompt, index) => (
          <button
            key={index}
            onClick={() => onPromptClick(prompt)}
            className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all duration-200 ease-in-out shadow-sm"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedPrompts;
