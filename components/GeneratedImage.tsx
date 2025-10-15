import React, { useState } from 'react';

const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" /><path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" /></svg>;
const DevelopIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M9.53 2.3a.75.75 0 0 1 1.05-.002l.002.002 1.11 2.22a.75.75 0 0 0 .56.41l2.45.35a.75.75 0 0 1 .41 1.28l-1.77 1.73a.75.75 0 0 0-.21.66l.42 2.44a.75.75 0 0 1-1.09.79l-2.19-1.15a.75.75 0 0 0-.7 0l-2.19 1.15a.75.75 0 0 1-1.09-.79l.42-2.44a.75.75 0 0 0-.21-.66l-1.77-1.73a.75.75 0 0 1 .41-1.28l2.45-.35a.75.75 0 0 0 .56-.41L9.53 2.3ZM12.5 12a.75.75 0 0 1 .75.75V15h1.75a.75.75 0 0 1 0 1.5H13.25v1.75a.75.75 0 0 1-1.5 0V16.5h-1.75a.75.75 0 0 1 0-1.5H11.75v-2.25A.75.75 0 0 1 12.5 12Z" clipRule="evenodd" /></svg>;
const ColorIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M.75 5.023A3.483 3.483 0 0 1 4.018 2.5h11.964a3.483 3.483 0 0 1 3.265 2.523c.09.262.153.538.153.827v6.3c0 .289-.063.565-.153.827a3.483 3.483 0 0 1-3.265 2.523H4.018A3.483 3.483 0 0 1 .75 12.15V5.85c0-.289.063.565.153-.827ZM11 11.25a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Z" /><path d="M5 6.25a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM6.25 10a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z" /><path d="M9.375 7.5a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z" /><path d="M15 6.25a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM13.75 10a1.25 1.25 0 1 1 2.5 0 1.25 1.25 0 0 1-2.5 0Z" /></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="m2.695 14.762-1.262 3.155a.5.5 0 0 0 .65.65l3.155-1.262a4 4 0 0 0 1.343-.885L17.5 5.501a2.121 2.121 0 0 0-3-3L3.58 13.42a4 4 0 0 0-.885 1.343Z" /></svg>;
const ReimagineIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10 3.75a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 3.75ZM7.5 8.25c0 .414.336.75.75.75h3.5a.75.75 0 0 0 .75-.75V7.126a4.5 4.5 0 1 0-5 0v1.124ZM10 15a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" /></svg>;
const VariationsIcon = () => <svg xmlns="http://www.w.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M3.5 4.5a.5.5 0 0 0-.5.5v10a.5.5 0 0 0 .5.5h10a.5.5 0 0 0 .5-.5v-10a.5.5 0 0 0-.5-.5h-10Z" /><path opacity=".4" d="M16.5 6.5a.5.5 0 0 0-.5.5v10a.5.5 0 0 0 .5.5h-10a.5.5 0 0 0 0 1h10A1.5 1.5 0 0 0 18 17V7a.5.5 0 0 0-.5-.5Z" /></svg>;
const CopyPromptIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M7 3.5A1.5 1.5 0 0 1 8.5 2h3.879a1.5 1.5 0 0 1 1.06.44l3.122 3.12A1.5 1.5 0 0 1 17 6.622V16.5a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 6 16.5v-13Zm0-1.5A2.5 2.5 0 0 0 4.5 4.5v12A2.5 2.5 0 0 0 7 19h8a2.5 2.5 0 0 0 2.5-2.5V6.622a2.5 2.5 0 0 0-.732-1.768L13.646 1.732A2.5 2.5 0 0 0 11.879 1H8.5A1.5 1.5 0 0 1 7 2v1.5Z" /><path d="M8.5 7a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5Z" /></svg>;
const CopiedIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-green-400"><path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" /></svg>;

const SmallSpinner = () => <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>;

const ActionButton: React.FC<{ label: string, onClick: () => void, disabled?: boolean, children: React.ReactNode }> = ({ label, onClick, disabled = false, children }) => (
    <button 
        onClick={onClick} 
        disabled={disabled}
        className="flex flex-col items-center gap-1 text-xs font-medium text-white/80 hover:text-white disabled:text-zinc-500 disabled:cursor-not-allowed transition-colors" 
        title={label}
    >
        {children}
        <span className="hidden sm:inline">{label}</span>
    </button>
);

interface GeneratedImageProps {
    src: string;
    prompt: string;
    index: number;
    isEditing: boolean;
    onDevelop: (index: number) => void;
    onColors: (index: number) => void;
    onEdit: (index: number) => void;
    onReimagine: (index: number) => void;
    onVariations: (index: number) => void;
}

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ 
    src, 
    prompt,
    index,
    isEditing,
    onDevelop,
    onColors,
    onEdit,
    onReimagine,
    onVariations,
}) => {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopyPrompt = () => {
        if (!prompt) return;
        navigator.clipboard.writeText(prompt)
            .then(() => {
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2500);
            })
            .catch(err => console.error('Failed to copy text: ', err));
    };

    return (
        <div className="group relative rounded-xl overflow-hidden border-2 border-zinc-300/50 dark:border-zinc-700/50 flex flex-col shadow-lg shadow-black/30">
            <div className="relative">
                 <img src={src} alt="Generated Ad" className="w-full h-auto" />
                 {isEditing && (
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center z-20">
                        <SmallSpinner />
                        <span className="text-white mt-2 text-sm">جاري التطوير...</span>
                    </div>
                 )}
                 {/* Hover Overlay with Controls */}
                 <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 p-3">
                    <div className="bg-black/20 backdrop-blur-md rounded-lg p-2">
                        <div className="flex justify-around items-center">
                            <ActionButton label="تطوير" onClick={() => onDevelop(index)} disabled={isEditing}><DevelopIcon /></ActionButton>
                            <ActionButton label="ألوان" onClick={() => onColors(index)} disabled={isEditing}><ColorIcon /></ActionButton>
                            <ActionButton label="تنويعات" onClick={() => onVariations(index)} disabled={isEditing}><VariationsIcon /></ActionButton>
                            <ActionButton label="تعديل" onClick={() => onEdit(index)} disabled={isEditing}><EditIcon /></ActionButton>
                            <ActionButton label="إعادة إبداع" onClick={() => onReimagine(index)} disabled={isEditing}><ReimagineIcon /></ActionButton>
                            <ActionButton label={isCopied ? "تم النسخ" : "نسخ"} onClick={handleCopyPrompt} disabled={isEditing || isCopied}>
                                {isCopied ? <CopiedIcon /> : <CopyPromptIcon />}
                            </ActionButton>
                            <a href={src} download={`adpro-ai-image-${Date.now()}.png`} title="تحميل" className={`flex flex-col items-center gap-1 text-xs font-medium text-white/80 hover:text-white transition-colors ${isEditing ? 'text-zinc-500 cursor-not-allowed pointer-events-none' : ''}`}>
                                <DownloadIcon />
                                <span className="hidden sm:inline">تحميل</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};