import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ImageUploader } from './components/ImageUploader';
import { AdControls } from './components/AdControls';
import { ResultsDisplay } from './components/ResultsDisplay';
import { Toast, ToastProps } from './components/Toast';
import { AdGenerationConfig, IdeaCohesion, AdType, AdStyle, HumanComp, CharacterConsistency, PeoplePresence, MaleClothing, FemaleClothing, Footwear, CreativePerspective, ProcessingModel, WorkMode, Campaign, AdAspectRatio, ApiKey, AdTone, AdLighting, CameraAndLens, HumanAge, AdLocation, FacialExpression } from './types';
import { fileToBase64, generateCreativeAssets, editImage } from './services/geminiService';
import { ApiKeyManagerModal } from './components/ApiKeyManagerModal';

type Theme = 'light' | 'dark';
type GenerationProgress = { current: number; total: number };

const App: React.FC = () => {
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('');
    const [generationProgress, setGenerationProgress] = useState<GenerationProgress | null>(null);
    const [generatedImages, setGeneratedImages] = useState<string[]>([]);
    const [generatedPrompts, setGeneratedPrompts] = useState<string[]>([]);
    const [campaignData, setCampaignData] = useState<Campaign | null>(null);
    const [toast, setToast] = useState<Omit<ToastProps, 'onClose'> | null>(null);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [theme, setTheme] = useState<Theme>(() => {
        return (localStorage.getItem('theme') as Theme) || 'dark';
    });
    const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState<boolean>(false);
    const [apiKeys, setApiKeys] = useState<ApiKey[]>(() => {
        const savedKeys = localStorage.getItem('apiKeys');
        return savedKeys ? JSON.parse(savedKeys) : [];
    });
    const [selectedApiKeyName, setSelectedApiKeyName] = useState<string>(() => {
        return localStorage.getItem('selectedApiKeyName') || 'Default';
    });


    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

     useEffect(() => {
        localStorage.setItem('apiKeys', JSON.stringify(apiKeys));
    }, [apiKeys]);

    useEffect(() => {
        localStorage.setItem('selectedApiKeyName', selectedApiKeyName);
    }, [selectedApiKeyName]);

    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => {
                setToast(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    const [adConfig, setAdConfig] = useState<AdGenerationConfig>({
        numImages: 2,
        ideaCohesion: IdeaCohesion.Different,
        peoplePresence: PeoplePresence.Automatic,
        adType: AdType.Automatic,
        adStyle: AdStyle.Automatic,
        creativePerspective: CreativePerspective.Automatic,
        adAspectRatio: AdAspectRatio.Automatic,
        humanComp: HumanComp.Automatic,
        userPrompt: '',
        characterConsistency: CharacterConsistency.Automatic,
        processingModel: ProcessingModel.Accurate,
        maleClothing: MaleClothing.Automatic,
        femaleClothing: FemaleClothing.Automatic,
        footwear: Footwear.Automatic,
        workMode: WorkMode.SmartAutomatic,
        negativePrompt: '',
        adTone: AdTone.Automatic,
        adLighting: AdLighting.Automatic,
        cameraAndLens: CameraAndLens.Automatic,
        // v3.0 New Fields
        humanAge: HumanAge.Automatic,
        adLocation: AdLocation.Automatic,
        facialExpression: FacialExpression.Automatic,
    });

    const getActiveApiKey = useCallback((): string | undefined => {
        if (selectedApiKeyName === 'Default') {
            return process.env.API_KEY;
        }
        const selectedKey = apiKeys.find(k => k.name === selectedApiKeyName);
        return selectedKey?.key;
    }, [selectedApiKeyName, apiKeys]);


    const handleImageUpload = async (file: File) => {
        const base64 = await fileToBase64(file);
        setUploadedImage(base64);
        setGeneratedImages([]);
        setGeneratedPrompts([]);
        setCampaignData(null);
        setToast(null);
    };

    const handleGenerate = useCallback(async () => {
        if (!uploadedImage) {
            setToast({ message: 'الرجاء رفع صورة المنتج أولاً.', type: 'error' });
            return;
        }

        const apiKey = getActiveApiKey();
        if (!apiKey) {
            setToast({ message: 'الرجاء تحديد مفتاح API صالح من مدير المفاتيح.', type: 'error' });
            setIsApiKeyModalOpen(true);
            return;
        }

        setIsLoading(true);
        setGeneratedImages([]);
        setGeneratedPrompts([]);
        setCampaignData(null);
        setGenerationProgress(null);
        setLoadingMessage('');
        setToast(null);

        const finalAdConfig = {
            ...adConfig,
            numImages: adConfig.numImages <= 0 ? 1 : adConfig.numImages,
            ideaCohesion: adConfig.workMode === WorkMode.IntegratedCampaign ? IdeaCohesion.Connected : adConfig.ideaCohesion,
        };
        
        const onImageGenerated = (image: string, prompt: string, progress: GenerationProgress) => {
            setGeneratedImages(prev => [...prev, image]);
            setGeneratedPrompts(prev => [...prev, prompt]);
            setGenerationProgress(progress);
        };
        
        const onStatusUpdate = (message: string) => {
            setLoadingMessage(message);
        };

        try {
            const { campaign } = await generateCreativeAssets(uploadedImage, finalAdConfig, apiKey, onImageGenerated, onStatusUpdate);
            if (campaign) {
                setCampaignData(campaign);
            }
            if (generatedImages.length > 0 || campaign) { // Avoid success message if nothing was generated
                setToast({ message: 'اكتملت عملية الإبداع بنجاح!', type: 'success' });
            }
        } catch (e) {
            console.error(e);
            const errorMessage = e instanceof Error ? e.message : 'حدث خطأ غير متوقع.';
            setToast({ message: `${errorMessage} الرجاء التحقق من مفتاح API المحدد أو المحاولة مرة أخرى.`, type: 'error' });
        } finally {
            setIsLoading(false);
            setGenerationProgress(null);
            setLoadingMessage('');
        }
    }, [uploadedImage, adConfig, getActiveApiKey, generatedImages.length]);

    const handleImageAction = useCallback(async (index: number, prompt: string, actionName: string) => {
        const imageToEdit = generatedImages[index];
        if (!imageToEdit) return;
        
        const apiKey = getActiveApiKey();
        if (!apiKey) {
            setToast({ message: 'الرجاء تحديد مفتاح API صالح من مدير المفاتيح.', type: 'error' });
            setIsApiKeyModalOpen(true);
            return;
        }

        setEditingIndex(index);
        setToast(null);

        try {
            const newImage = await editImage(imageToEdit, prompt, apiKey);
            setGeneratedImages(currentImages => {
                const newImages = [...currentImages];
                newImages[index] = newImage;
                return newImages;
            });
            setToast({ message: `تمت عملية ${actionName} بنجاح!`, type: 'success' });
        } catch (e) {
            console.error(e);
            const errorMessage = e instanceof Error ? e.message : `فشلت عملية ${actionName}.`;
            setToast({ message: `${errorMessage} الرجاء التحقق من مفتاح API المحدد أو المحاولة مرة أخرى.`, type: 'error' });
        } finally {
            setEditingIndex(null);
        }
    }, [generatedImages, getActiveApiKey]);

    const handleDevelop = (index: number) => {
        const prompt = "Recreate this image with masterful, hyper-realistic, 8K cinematic quality. The goal is to capture the same scene and subject but with significantly more detail, as if it were shot with a high-end professional camera (e.g., Hasselblad). Focus on achieving ultra-fine textures on all surfaces, physically accurate lighting and shadows, and perfect clarity. The composition, subject, and core elements must remain the same, but the overall execution should be elevated to the highest standard of photorealism.";
        handleImageAction(index, prompt, 'التطوير');
    };

    const handleColors = (index: number) => {
        const prompt = "Recreate this image with professional color grading applied. The goal is to adjust the color balance, contrast, and lighting to evoke a more vibrant and visually appealing mood, similar to a cinematic color grade. The changes should be subtle, enhancing the existing scene without drastically altering it, and must maintain realism.";
        handleImageAction(index, prompt, 'تعديل الألوان');
    };
    
    const handleEdit = (index: number) => {
        const userInstruction = window.prompt("ماذا تريد تعديله في الصورة؟ (مثال: غير الخلفية إلى شاطئ)");
        if (userInstruction) {
            const prompt = `Intelligently edit this image. The user wants to: "${userInstruction}". Apply this change seamlessly and realistically, preserving the overall quality and composition of the rest of the image. The product must not be altered.`;
            handleImageAction(index, prompt, 'التعديل');
        }
    };
    
    const handleReimagine = (index: number) => {
        const originalPrompt = generatedPrompts[index];
        const prompt = `Re-imagine this advertisement based on its original core concept. Keep the same product but create a completely new and different scene, composition, and lighting. Be creative and generate a fresh, photorealistic concept at 8K quality. Original Concept Hint: "${originalPrompt}"`;
        handleImageAction(index, prompt, 'إعادة الإبداع');
    };
    
    const handleVariations = (index: number) => {
        const originalPrompt = generatedPrompts[index];
        const prompt = `Generate a new variation of this scene based on the original master prompt. The goal is a subtle yet distinct alternative. Keep the core concept, lighting, and mood, but intelligently change the composition, camera angle, or the character's pose/expression slightly. The product must remain the central focus. The output must be a hyper-realistic 8K photograph. Original Master Prompt: "${originalPrompt}"`;
        handleImageAction(index, prompt, 'إنشاء تنويع');
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header theme={theme} setTheme={setTheme} onApiKeyManagerOpen={() => setIsApiKeyModalOpen(true)} />
            <main className="flex-grow container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Controls Column */}
                <div className="lg:col-span-4 bg-zinc-50/70 dark:bg-zinc-900/70 backdrop-blur-2xl rounded-2xl p-6 flex flex-col gap-6 self-start border border-zinc-300/50 dark:border-zinc-700/50 shadow-2xl shadow-indigo-900/5 dark:shadow-indigo-900/10">
                    <ImageUploader onImageUpload={handleImageUpload} uploadedImagePreview={uploadedImage} />
                    
                    <AdControls 
                        config={adConfig} 
                        setConfig={setAdConfig}
                    />

                    <button
                        onClick={handleGenerate}
                        disabled={isLoading || !uploadedImage || editingIndex !== null}
                        className="w-full bg-gradient-to-br from-indigo-500 to-indigo-700 text-white font-black text-lg py-4 px-6 rounded-xl hover:from-indigo-600 hover:to-indigo-800 disabled:from-zinc-400 disabled:to-zinc-500 dark:disabled:from-zinc-600 dark:disabled:to-zinc-700 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 shadow-xl shadow-indigo-500/30 dark:shadow-indigo-800/40 mt-2"
                    >
                        {isLoading ? '...جاري الإبداع' : 'صمم إعلانك الآن'}
                    </button>
                </div>

                {/* Results Column */}
                <div className="lg:col-span-8 bg-zinc-200/50 dark:bg-zinc-900/50 backdrop-blur-2xl rounded-2xl p-6 min-h-[60vh] border border-zinc-300/50 dark:border-zinc-700/50 shadow-inner shadow-black/5">
                    <ResultsDisplay 
                        isLoading={isLoading} 
                        images={generatedImages}
                        prompts={generatedPrompts}
                        campaignData={campaignData}
                        editingIndex={editingIndex}
                        generationProgress={generationProgress}
                        loadingMessage={loadingMessage}
                        onDevelop={handleDevelop}
                        onColors={handleColors}
                        onEdit={handleEdit}
                        onReimagine={handleReimagine}
                        onVariations={handleVariations}
                    />
                </div>
            </main>
            <Footer />
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            <ApiKeyManagerModal
                isOpen={isApiKeyModalOpen}
                onClose={() => setIsApiKeyModalOpen(false)}
                apiKeys={apiKeys}
                setApiKeys={setApiKeys}
                selectedApiKeyName={selectedApiKeyName}
                setSelectedApiKeyName={setSelectedApiKeyName}
            />
        </div>
    );
};

export default App;