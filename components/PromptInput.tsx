
import React from 'react';

interface PromptInputProps {
    prompt: string;
    onPromptChange: (value: string) => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({ prompt, onPromptChange }) => {
    return (
        <div>
            <h2 className="text-lg font-bold text-indigo-300 mb-2">3. أدخل فكرتك الإعلانية</h2>
            <textarea
                value={prompt}
                onChange={(e) => onPromptChange(e.target.value)}
                placeholder="أدخل وصفًا بسيطًا أو فكرة إعلانية..."
                className="w-full h-28 p-3 bg-gray-900/50 border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition text-white"
            />
        </div>
    );
};
