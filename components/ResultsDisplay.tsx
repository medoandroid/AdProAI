import React from 'react';
import { GeneratedImage } from './GeneratedImage';
import { Campaign } from '../types';

type GenerationProgress = { current: number; total: number } | null;

interface ResultsDisplayProps {
    isLoading: boolean;
    images: string[];
    prompts: string[];
    campaignData: Campaign | null;
    editingIndex: number | null;
    generationProgress: GenerationProgress;
    loadingMessage: string;
    onDevelop: (index: number) => void;
    onColors: (index: number) => void;
    onEdit: (index: number) => void;
    onReimagine: (index: number) => void;
    onVariations: (index: number) => void;
}

const Spinner: React.FC<{ progress: GenerationProgress, message: string }> = ({ progress, message }) => (
    <div className="flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16">
            <div className="grid grid-cols-2 grid-rows-2 gap-2 w-full h-full animate-spin">
                <div className="bg-indigo-500 rounded-full animate-pulse"></div>
                <div className="bg-indigo-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                <div className="bg-indigo-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
                <div className="bg-indigo-500 rounded-full animate-pulse [animation-delay:0.6s]"></div>
            </div>
        </div>
        <p className="text-lg text-zinc-600 dark:text-zinc-300 text-center">
            {message || 'يقوم المصمم الذكي بتحليل منتجك بعمق ثم يبدأ الإبداع...'}
            {!message && <br/>}
            {!message && 'قد يستغرق الأمر بضع لحظات.'}
        </p>
        {progress && (
            <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mt-2 animate-fade-in">
                جاري إنشاء الصورة {progress.current} من {progress.total}
            </p>
        )}
    </div>
);

const SparklesIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-24 w-24 mb-4 text-zinc-300 dark:text-zinc-700">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
    </svg>
);

const TargetIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-indigo-600 dark:text-indigo-400"><path d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h6a.75.75 0 000-1.5h-5.25V6z" /></svg>;
const CopyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-indigo-600 dark:text-indigo-400"><path fillRule="evenodd" d="M4.5 3.75A.75.75 0 015.25 3h13.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75zM4.5 7.5A.75.75 0 015.25 6h13.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75zM4.5 11.25a.75.75 0 01.75-.75h13.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75zM4.5 15a.75.75 0 01.75-.75h13.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75zM4.5 18.75a.75.75 0 01.75-.75h13.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>;

const InitialState: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center text-zinc-500 dark:text-zinc-500">
        <SparklesIcon />
        <h3 className="text-2xl font-bold text-zinc-600 dark:text-zinc-400">مساحة الإبداع الخاصة بك</h3>
        <p className="max-w-md mt-2">نتائج حملتك الإعلانية السينمائية ستظهر هنا. ارفع صورة منتجك، اضبط خيارات الإخراج الفني، ودع السحر يبدأ.</p>
    </div>
);

const CampaignBrief: React.FC<{ campaignData: Campaign }> = ({ campaignData }) => (
    <div className="flex flex-col gap-6 animate-fade-in-up">
        {/* Slogan */}
        <div className="text-center border-b-2 border-indigo-500/10 dark:border-indigo-500/20 pb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 mb-2">شعار الحملة</h2>
            <p className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-zinc-800 to-zinc-600 dark:from-zinc-100 dark:to-zinc-300">
                "{campaignData.slogan}"
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Target Audience */}
            <div className="bg-white/50 dark:bg-zinc-800/40 p-4 rounded-xl border border-zinc-300/30 dark:border-zinc-700/50">
                <div className="flex items-center gap-3 mb-2">
                    <div className="bg-indigo-500/10 p-2 rounded-full"><TargetIcon /></div>
                    <h3 className="text-lg font-bold text-indigo-700 dark:text-indigo-300">الجمهور المستهدف</h3>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 whitespace-pre-line">{campaignData.targetAudience}</p>
            </div>

            {/* Ad Copy */}
            <div className="bg-white/50 dark:bg-zinc-800/40 p-4 rounded-xl border border-zinc-300/30 dark:border-zinc-700/50">
                <div className="flex items-center gap-3 mb-2">
                    <div className="bg-indigo-500/10 p-2 rounded-full"><CopyIcon /></div>
                    <h3 className="text-lg font-bold text-indigo-700 dark:text-indigo-300">النص الإعلاني</h3>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 whitespace-pre-line">{campaignData.adCopy}</p>
            </div>
        </div>
        
         <div>
            <h3 className="text-xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-4 pt-4 border-t-2 border-indigo-500/10 dark:border-indigo-500/20">المرئيات الإبداعية</h3>
        </div>
    </div>
);

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ 
    isLoading, 
    images, 
    prompts,
    campaignData,
    editingIndex, 
    generationProgress,
    loadingMessage,
    onDevelop,
    onColors,
    onEdit,
    onReimagine,
    onVariations,
}) => {
    const hasContent = images.length > 0 || campaignData;

    if (isLoading && !hasContent) {
        return (
            <div className="h-full flex items-center justify-center">
                <Spinner progress={generationProgress} message={loadingMessage} />
            </div>
        );
    }

    if (!isLoading && !hasContent) {
        return (
            <div className="h-full flex items-center justify-center">
               <InitialState />
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-8">
            {campaignData && <CampaignBrief campaignData={campaignData} />}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                {images.map((image, index) => (
                    <GeneratedImage 
                        key={index} 
                        src={image}
                        prompt={prompts[index]}
                        index={index}
                        isEditing={editingIndex === index}
                        onDevelop={onDevelop}
                        onColors={onColors}
                        onEdit={onEdit}
                        onReimagine={onReimagine}
                        onVariations={onVariations}
                    />
                ))}
            </div>
             {isLoading && hasContent && (
                <div className="mt-4">
                    <Spinner progress={generationProgress} message={loadingMessage} />
                </div>
            )}
        </div>
    );
};