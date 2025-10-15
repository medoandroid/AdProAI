import React, { useRef } from 'react';

interface ImageUploaderProps {
    onImageUpload: (file: File) => void;
    uploadedImagePreview: string | null;
}

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-12 w-12 text-zinc-400 dark:text-zinc-600"><path d="M11.25 10.5V18a.75.75 0 001.5 0v-7.5l1.06 1.06a.75.75 0 001.06-1.06l-2.25-2.25a.75.75 0 00-1.06 0l-2.25 2.25a.75.75 0 101.06 1.06l1.06-1.06z" /><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM3.5 12a8.5 8.5 0 1117 0 8.5 8.5 0 01-17 0z" clipRule="evenodd" /></svg>
);


export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, uploadedImagePreview }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onImageUpload(file);
        }
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        const file = event.dataTransfer.files?.[0];
        if (file) {
            onImageUpload(file);
        }
    };

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div>
            <h2 className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mb-2">1. ارفع صورة المنتج</h2>
            <div
                onClick={handleClick}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="cursor-pointer border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-xl p-6 text-center transition-all duration-300 hover:border-indigo-500 dark:hover:border-indigo-500 hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/png, image/jpeg, image/webp"
                />
                {uploadedImagePreview ? (
                    <img src={uploadedImagePreview} alt="Product Preview" className="max-h-48 mx-auto rounded-lg object-contain" />
                ) : (
                    <div className="flex flex-col items-center justify-center space-y-2">
                        <UploadIcon />
                        <p className="text-zinc-500 dark:text-zinc-400">اسحب وأفلت صورة المنتج هنا، أو انقر للاختيار</p>
                        <p className="text-xs text-zinc-400 dark:text-zinc-500">PNG, JPG, WEBP</p>
                    </div>
                )}
            </div>
        </div>
    );
};