import React, { useState, useEffect } from 'react';

interface CustomSelectProps {
    label: string;
    value: string;
    options: { value: string; label: string | undefined }[];
    onChange: (value: string) => void;
}

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-zinc-400"><path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" /></svg>
);

export const CustomSelect: React.FC<CustomSelectProps> = ({ label, value, options, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectedLabel = options.find(opt => opt.value === value)?.label || '';

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    const handleSelect = (newValue: string) => {
        onChange(newValue);
        setIsOpen(false);
    };

    return (
        <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">{label}</label>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="w-full flex justify-between items-center p-2 bg-zinc-100/50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition text-zinc-700 dark:text-white text-right"
            >
                <span className="truncate">{selectedLabel}</span>
                <ChevronDownIcon />
            </button>

            {isOpen && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md animate-fade-in"
                    onClick={() => setIsOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="dialog-label"
                >
                    <div 
                        className="bg-zinc-100/90 dark:bg-zinc-900/90 backdrop-blur-xl rounded-2xl w-full max-w-sm m-4 max-h-[80vh] overflow-y-auto p-2 border border-zinc-300/30 dark:border-zinc-700/50 shadow-2xl flex flex-col"
                        onClick={e => e.stopPropagation()}
                    >
                         <h3 id="dialog-label" className="text-lg font-bold text-center p-3 text-zinc-800 dark:text-zinc-200">{label}</h3>
                         <div className="flex flex-col gap-1 p-2">
                            {options.map(opt => (
                                <button
                                    key={opt.value}
                                    onClick={() => handleSelect(opt.value)}
                                    className={`w-full text-right p-4 rounded-lg transition-colors ${
                                        value === opt.value 
                                        ? 'bg-indigo-600 text-white font-bold shadow-md' 
                                        : 'hover:bg-zinc-200/70 dark:hover:bg-zinc-800/70 text-zinc-800 dark:text-zinc-200'
                                    }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                         </div>
                    </div>
                </div>
            )}
        </div>
    );
};