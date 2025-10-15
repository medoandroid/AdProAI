import React, { useEffect, useState } from 'react';
import { AdGenerationConfig, IdeaCohesion, AdType, AdStyle, HumanComp, CharacterConsistency, PeoplePresence, MaleClothing, FemaleClothing, Footwear, CreativePerspective, ProcessingModel, WorkMode, AdAspectRatio, AdTone, AdLighting, CameraAndLens, HumanAge, AdLocation, FacialExpression } from '../types';
import { CustomSelect } from './CustomSelect';

interface AdControlsProps {
    config: AdGenerationConfig;
    setConfig: React.Dispatch<React.SetStateAction<AdGenerationConfig>>;
}

const Section: React.FC<{
    title: string;
    id: string;
    openSection: string | null;
    setOpenSection: (id: string | null) => void;
    children: React.ReactNode;
}> = ({ title, id, openSection, setOpenSection, children }) => {
    const isOpen = openSection === id;
    return (
        <div className="border-b border-zinc-200/80 dark:border-zinc-800/80 last:border-b-0">
            <button
                onClick={() => setOpenSection(isOpen ? null : id)}
                className="w-full flex justify-between items-center py-4 text-right"
                aria-expanded={isOpen}
            >
                <h2 className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{title}</h2>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-6 h-6 text-zinc-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                </svg>
            </button>
            {isOpen && (
                <div className="pb-4 pt-2 flex flex-col gap-4 animate-fade-in bg-indigo-900/5 dark:bg-indigo-500/5 -mx-4 px-4">
                    {children}
                </div>
            )}
        </div>
    );
};

const RadioButtonGroup: React.FC<{
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
    gridCols?: string;
    disabled?: boolean;
}> = ({ label, value, onChange, options, gridCols = 'grid-cols-3', disabled = false }) => (
    <div>
        <label className={`block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2 ${disabled ? 'opacity-50' : ''}`}>{label}</label>
        <div className={`grid ${gridCols} gap-2 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
            {options.map(opt => (
                <button
                    key={opt.value}
                    onClick={() => !disabled && onChange(opt.value)}
                    disabled={disabled}
                    className={`w-full px-3 py-2 rounded-lg border text-xs sm:text-sm transition-all duration-200 ${value === opt.value ? 'bg-indigo-600 border-indigo-500 font-semibold text-white shadow-md' : 'bg-zinc-200/50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700 hover:bg-zinc-300/50 dark:hover:bg-zinc-700/50'}`}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    </div>
);

export const AdControls: React.FC<AdControlsProps> = ({ config, setConfig }) => {
    
    const [openSection, setOpenSection] = useState<string | null>('mode');

    const handleConfigChange = (field: keyof AdGenerationConfig, value: any) => {
        setConfig(prev => ({ ...prev, [field]: value }));
    };

    useEffect(() => {
        if (config.workMode === WorkMode.IntegratedCampaign) {
            handleConfigChange('ideaCohesion', IdeaCohesion.Connected);
        }
    }, [config.workMode]);

    const handleNumImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value;
        if (rawValue === '') {
            handleConfigChange('numImages', 0);
        } else {
            const num = parseInt(rawValue, 10);
            if (!isNaN(num)) {
                const clampedNum = Math.max(0, Math.min(num, 12));
                handleConfigChange('numImages', clampedNum);
            }
        }
    };

    const footwearOptions = Object.values(Footwear)
        .filter(v => config.humanComp === HumanComp.Male ? v !== Footwear.Heels : true)
        .map(v => ({ value: v, label: {
            [Footwear.Sneakers]: 'حذاء رياضي', [Footwear.FormalShoes]: 'حذاء رسمي', [Footwear.Sandals]: 'صندل',
            [Footwear.Boots]: 'بوت', [Footwear.Slippers]: 'شبشب', [Footwear.Heels]: 'كعب عالي', [Footwear.Automatic]: 'تلقائي'
        }[v]
    }));

    const isCampaignMode = config.workMode === WorkMode.IntegratedCampaign;
    const peoplePresent = config.peoplePresence === PeoplePresence.WithPeople;

    return (
        <div className="flex flex-col -my-4">
             <Section title="وضع العمل" id="mode" openSection={openSection} setOpenSection={setOpenSection}>
                 <RadioButtonGroup
                    label=""
                    value={config.workMode}
                    onChange={(value) => handleConfigChange('workMode', value)}
                    options={[
                        { value: WorkMode.SmartAutomatic, label: 'تصميم إعلان فردي' },
                        { value: WorkMode.IntegratedCampaign, label: 'حملة إعلانية متكاملة' },
                    ]}
                    gridCols="grid-cols-2"
                />
            </Section>

            <Section title="الإعدادات العامة" id="general" openSection={openSection} setOpenSection={setOpenSection}>
                <div>
                    <label htmlFor="num-images-input" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">عدد الصور</label>
                    <input
                        id="num-images-input"
                        type="number"
                        min="1"
                        max="12"
                        value={config.numImages <= 0 ? '' : config.numImages}
                        onChange={handleNumImagesChange}
                        className="w-full p-2 bg-zinc-100/50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition text-zinc-700 dark:text-white"
                    />
                     <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
                        {isCampaignMode ? "عدد المرئيات للحملة." : "يمكنك اختيار من 1 إلى 12 صورة."}
                     </p>
                </div>

                <RadioButtonGroup
                    label="نموذج المعالجة الذكي"
                    value={config.processingModel}
                    onChange={(value) => handleConfigChange('processingModel', value)}
                    options={[
                        { value: ProcessingModel.Accurate, label: 'الأفضل (جودة ودقة أعلى)' },
                        { value: ProcessingModel.Fast, label: 'الأسرع (إبداع فوري)' },
                    ]}
                    gridCols="grid-cols-2"
                />

                 <RadioButtonGroup
                    label="ترابط الأفكار"
                    value={config.ideaCohesion}
                    onChange={(value) => handleConfigChange('ideaCohesion', value)}
                    options={[
                        { value: IdeaCohesion.Different, label: 'أفكار مختلفة' },
                        { value: IdeaCohesion.Connected, label: 'فكرة مترابطة' },
                    ]}
                    gridCols="grid-cols-2"
                    disabled={isCampaignMode}
                />

                {isCampaignMode && (
                    <CustomSelect
                        label="نبرة الحملة الإعلانية"
                        value={config.adTone}
                        onChange={(value) => handleConfigChange('adTone', value)}
                        options={Object.values(AdTone).map(v => ({ value: v, label: {
                            [AdTone.Professional]: 'احترافي', [AdTone.Friendly]: 'ودي', [AdTone.Humorous]: 'فكاهي', [AdTone.Luxurious]: 'فاخر', [AdTone.Urgent]: 'عاجل/حصري', [AdTone.Inspirational]: 'ملهم', [AdTone.Automatic]: 'تلقائي'
                        }[v] }))}
                    />
                )}
            </Section>

            <Section title="الإخراج الفني والسينمائي" id="cinematic" openSection={openSection} setOpenSection={setOpenSection}>
                <CustomSelect
                    label="موقع التصوير السينمائي"
                    value={config.adLocation}
                    onChange={(value) => handleConfigChange('adLocation', value as AdLocation)}
                    options={Object.values(AdLocation).map(v => ({ value: v, label: {
                        [AdLocation.Automatic]: 'تلقائي ذكي استراتيجي',
                        [AdLocation.MinimalistWhiteStudio]: 'استوديو أبيض بسيط (Cyclorama)',
                        [AdLocation.DarkMoodyStudio]: 'استوديو داكن وغامض',
                        [AdLocation.IndustrialLoftStudio]: 'استوديو صناعي (Loft)',
                        [AdLocation.VibrantColorBlockStudio]: 'استوديو ألوان حيوية',
                        [AdLocation.ModernCityRooftop]: 'سطح ناطحة سحاب عصرية',
                        [AdLocation.NeonLitAlley]: 'زقاق مضاء بالنيون (سايبربانك)',
                        [AdLocation.HistoricCobblestoneStreet]: 'شارع تاريخي مرصوف بالحصى',
                        [AdLocation.GrandCentralStation]: 'محطة قطار كبرى (فخمة)',
                        [AdLocation.LuxuriousModernPenthouse]: 'بنتهاوس فاخر وعصري',
                        [AdLocation.OpulentPalaceBallroom]: 'قاعة رقص في قصر فخم',
                        [AdLocation.CozyLibraryWithFireplace]: 'مكتبة دافئة مع مدفأة',
                        [AdLocation.ModernArtGallery]: 'معرض فني حديث',
                        [AdLocation.CozyCafe]: 'مقهى دافئ وأنيق',
                        [AdLocation.SereneBeachDawn]: 'شاطئ هادئ عند الفجر',
                        [AdLocation.DramaticMountainPeak]: 'قمة جبلية درامية',
                        [AdLocation.EnchantedForestPath]: 'مسار غابة ساحر',
                        [AdLocation.VastDesertDunesAtSunset]: 'كثبان صحراوية عند الغروب',
                        [AdLocation.AncientEgyptianTemple]: 'معبد مصري قديم',
                        [AdLocation.GrecoRomanRuins]: 'أطلال يونانية-رومانية',
                        [AdLocation.TraditionalJapaneseGarden]: 'حديقة يابانية تقليدية',
                        [AdLocation.SurrealDreamscape]: 'مشهد سريالي حالم',
                        [AdLocation.CosmicNebulaBackground]: 'خلفية سديم كوني',
                        [AdLocation.GeometricPatternWorld]: 'عالم من الأنماط الهندسية',
                    }[v] }))}
                />

                <CustomSelect
                    label="الإضاءة السينمائية"
                    value={config.adLighting}
                    onChange={(value) => handleConfigChange('adLighting', value as AdLighting)}
                    options={Object.values(AdLighting).map(v => ({ value: v, label: {
                        [AdLighting.Automatic]: 'تلقائي ذكي',
                        [AdLighting.Studio]: 'إضاءة استوديو',
                        [AdLighting.GoldenHour]: 'الساعة الذهبية',
                        [AdLighting.SoftNaturalLight]: 'إضاءة طبيعية ناعمة',
                        [AdLighting.Rembrandt]: 'إضاءة رامبرانت (فنية)',
                        [AdLighting.Butterfly]: 'إضاءة الفراشة (جمالية)',
                        [AdLighting.Split]: 'إضاءة جانبية (دراما)',
                        [AdLighting.CinematicNoir]: 'سينمائي نوير (غامض)',
                        [AdLighting.DramaticRimLight]: 'إضاءة خلفية درامية',
                        [AdLighting.MistyMorning]: 'ضوء الصباح الضبابي',
                        [AdLighting.CyberpunkNeon]: 'نيون سايبربانك',
                        [AdLighting.VibrantAndColorful]: 'إضاءة ملونة وحيوية',
                    }[v] }))}
                />

                <CustomSelect
                    label="الكاميرا والعدسة الاحترافية"
                    value={config.cameraAndLens}
                    onChange={(value) => handleConfigChange('cameraAndLens', value as CameraAndLens)}
                    options={Object.values(CameraAndLens).map(v => ({ value: v, label: {
                        [CameraAndLens.Automatic]: 'تلقائي ذكي',
                        [CameraAndLens.Portrait_85mm]: 'عدسة بورتريه 85mm (عزل قوي)',
                        [CameraAndLens.Standard_50mm]: 'عدسة 50mm f/1.2 (عين الإنسان)',
                        [CameraAndLens.WideAngle_24mm]: 'عدسة واسعة 24mm (مشهد كامل)',
                        [CameraAndLens.Telephoto_200mm]: 'عدسة مقربة 200mm (ضغط بصري)',
                        [CameraAndLens.Anamorphic]: 'عدسة أنامورفيك (سينمائية)',
                        [CameraAndLens.Macro]: 'عدسة ماكرو (تفاصيل فائقة)',
                        [CameraAndLens.Fisheye]: 'عدسة عين السمكة (منظور فريد)',
                        [CameraAndLens.TiltShift]: 'عدسة تيلت-شيفت (عالم مصغر)',
                    }[v] }))}
                />

                <CustomSelect
                    label="زاوية التصوير الإبداعية"
                    value={config.creativePerspective}
                    onChange={(value) => handleConfigChange('creativePerspective', value)}
                    options={Object.values(CreativePerspective).map(v => ({ value: v, label: {
                        [CreativePerspective.Automatic]: 'تلقائي ذكي (حسب المنتج)',
                        [CreativePerspective.EyeLevel]: 'منظور عين الإنسان (واقعي)',
                        [CreativePerspective.HighAngle]: 'زاوية علوية (شمولية)',
                        [CreativePerspective.LowAngle]: 'زاوية سفلية (بطولية)',
                        [CreativePerspective.BirdsEyeView]: 'منظور عين الطائر (فوقي)',
                        [CreativePerspective.WormsEyeView]: 'منظور دودي (ضخامة)',
                        [CreativePerspective.DutchAngle]: 'زاوية مائلة (ديناميكية)',
                        [CreativePerspective.OverTheShoulder]: 'من فوق الكتف (شخصي)',
                        [CreativePerspective.PointOfView]: 'منظور شخصي (غامر)',
                        [CreativePerspective.WideShot]: 'لقطة واسعة (سياق)',
                        [CreativePerspective.MediumShot]: 'لقطة متوسطة (توازن)',
                        [CreativePerspective.CloseUp]: 'لقطة قريبة (تفاصيل)',
                        [CreativePerspective.ExtremeCloseUp]: 'مقربة شديدة (أحاسيس)',
                        [CreativePerspective.MacroShot]: 'لقطة ماكرو (ملمس)',
                        [CreativePerspective.Silhouette]: 'صورة ظلية (غموض)',
                        [CreativePerspective.MotionBlur]: 'ضبابية الحركة (سرعة)',
                        [CreativePerspective.DroneShot]: 'لقطة درون (ملحمية)',
                        [CreativePerspective.ForcedPerspective]: 'منظور إجباري (خداع بصري)',
                        [CreativePerspective.SymmetricalPerspective]: 'تماثل مركزي (أناقة)',
                        [CreativePerspective.LeadingLines]: 'خطوط إرشادية (تركيز موجه)',
                        [CreativePerspective.Framing]: 'تأطير طبيعي (عمق وتركيز)',
                        [CreativePerspective.MirrorReflection]: 'انعكاس المرآة (ازدواجية وجمال)',
                        [CreativePerspective.MultiAngleComposite]: 'تركيب متعدد الزوايا (جنون إبداعي)',
                        [CreativePerspective.SatelliteView]: 'عين من فوق الكرة الأرضية (قمر صناعي)',
                    }[v] }))}
                />

                 <CustomSelect
                    label="مقاس الصورة (حسب المنصة)"
                    value={config.adAspectRatio}
                    onChange={(value) => handleConfigChange('adAspectRatio', value)}
                    options={Object.values(AdAspectRatio).map(v => ({ value: v, label: {
                        [AdAspectRatio.Automatic]: 'تلقائي ذكي (حسب الفكرة)',
                        [AdAspectRatio.Square_1_1]: 'مربع 1:1 (منشور انستغرام/فيسبوك)',
                        [AdAspectRatio.Portrait_4_5]: 'طولي 4:5 (منشور انستغرام/فيسبوك)',
                        [AdAspectRatio.Story_9_16]: 'ستوري 9:16 (انستغرام/فيسبوك/سناب)',
                        [AdAspectRatio.Landscape_16_9]: 'أفقي 16:9 (فيسبوك/يوتيوب/إكس)',
                    }[v] }))}
                />
            </Section>

            <Section title="النمط العام" id="style" openSection={openSection} setOpenSection={setOpenSection}>
                <CustomSelect
                    label="نوع الإعلان"
                    value={config.adType}
                    onChange={(value) => handleConfigChange('adType', value)}
                    options={Object.values(AdType).map(v => ({ value: v, label: {
                        [AdType.Product]: 'منتج عام', [AdType.Cosmetic]: 'تجميل', [AdType.Electronics]: 'إلكترونيات', [AdType.Clothing]: 'ملابس', [AdType.Food]: 'طعام', [AdType.Services]: 'خدمات', [AdType.Medical]: 'طبي', [AdType.PersonalBrand]: 'علامة شخصية', [AdType.Automatic]: 'تلقائي'
                    }[v] }))}
                />

                <CustomSelect
                    label="نمط الإعلان"
                    value={config.adStyle}
                    onChange={(value) => handleConfigChange('adStyle', value)}
                    options={Object.values(AdStyle).map(v => ({ value: v, label: {
                        [AdStyle.Realistic]: 'واقعي', [AdStyle.Fantasy]: 'خيالي', [AdStyle.Simple]: 'بسيط', [AdStyle.Luxurious]: 'فاخر', [AdStyle.Egyptian]: 'مصري', [AdStyle.International]: 'عالمي', [AdStyle.Automatic]: 'تلقائي'
                    }[v] }))}
                />
            </Section>
            
            <Section title="إعدادات الأشخاص" id="people" openSection={openSection} setOpenSection={setOpenSection}>
                <RadioButtonGroup
                    label="التواجد البشري"
                    value={config.peoplePresence}
                    onChange={(value) => handleConfigChange('peoplePresence', value)}
                    options={[
                        { value: PeoplePresence.WithPeople, label: 'مع أشخاص' },
                        { value: PeoplePresence.WithoutPeople, label: 'بدون أشخاص' },
                        { value: PeoplePresence.Automatic, label: 'تلقائي' },
                    ]}
                />

                {peoplePresent && (
                    <div className="flex flex-col gap-4 mt-2 p-3 bg-indigo-500/5 dark:bg-indigo-900/20 rounded-lg border border-indigo-500/10 transition-all animate-fade-in">
                         <h3 className="font-bold text-sm text-indigo-600 dark:text-indigo-300 -mb-2">تفاصيل الأشخاص</h3>
                        
                        <CustomSelect
                            label="الفئة العمرية"
                            value={config.humanAge}
                            onChange={(value) => handleConfigChange('humanAge', value as HumanAge)}
                            options={Object.values(HumanAge).map(v => ({ value: v, label: {
                                [HumanAge.Automatic]: 'تلقائي (حسب المنتج)',
                                [HumanAge.YoungAdult]: 'شباب بالغون (20-30)',
                                [HumanAge.Adult]: 'بالغون (30-40)',
                                [HumanAge.MiddleAged]: 'منتصف العمر (40-50)',
                            }[v] }))}
                        />

                        <CustomSelect
                            label="تعبير الوجه والمشاعر"
                            value={config.facialExpression}
                            onChange={(value) => handleConfigChange('facialExpression', value as FacialExpression)}
                            options={Object.values(FacialExpression).map(v => ({ value: v, label: {
                                [FacialExpression.Automatic]: 'تلقائي (حسب السياق)',
                                [FacialExpression.SubtleSmile]: 'ابتسامة خفيفة',
                                [FacialExpression.ConfidentSmirk]: 'ابتسامة واثقة',
                                [FacialExpression.IntenseFocus]: 'تركيز حاد',
                                [FacialExpression.JoyfulLaughter]: 'ضحكة سعيدة',
                                [FacialExpression.SereneContemplation]: 'تأمل هادئ',
                                [FacialExpression.AweAndWonder]: 'دهشة وإعجاب',
                            }[v] }))}
                        />
                        
                         <RadioButtonGroup
                            label="تكوين الأشخاص"
                            value={config.humanComp}
                            onChange={(value) => handleConfigChange('humanComp', value)}
                            options={Object.values(HumanComp).map(v => ({ value: v, label: {
                                [HumanComp.Male]: 'ذكور', [HumanComp.Female]: 'إناث', [HumanComp.Mixed]: 'مختلط', [HumanComp.Automatic]: 'تلقائي'
                            }[v] }))}
                            gridCols="grid-cols-4"
                         />

                        {config.humanComp !== HumanComp.Automatic && (
                            <div className="flex flex-col gap-4">
                                <h4 className="font-semibold text-xs text-indigo-500 dark:text-indigo-400 -mb-2">تفاصيل المظهر</h4>

                                {(config.humanComp === HumanComp.Male || config.humanComp === HumanComp.Mixed) && (
                                    <CustomSelect
                                        label="ملابس الرجال"
                                        value={config.maleClothing}
                                        onChange={(value) => handleConfigChange('maleClothing', value)}
                                        options={Object.values(MaleClothing).map(v => ({ value: v, label: {
                                            [MaleClothing.TShirt]: 'تيشيرت', [MaleClothing.Shirt]: 'قميص', [MaleClothing.Polo]: 'بولو', [MaleClothing.Suit]: 'بدلة',
                                            [MaleClothing.Hoodie]: 'هودي', [MaleClothing.Jacket]: 'جاكيت', [MaleClothing.Automatic]: 'تلقائي'
                                        }[v] }))}
                                    />
                                )}

                                {(config.humanComp === HumanComp.Female || config.humanComp === HumanComp.Mixed) && (
                                     <CustomSelect
                                        label="ملابس النساء"
                                        value={config.femaleClothing}
                                        onChange={(value) => handleConfigChange('femaleClothing', value)}
                                        options={Object.values(FemaleClothing).map(v => ({ value: v, label: {
                                            [FemaleClothing.Blouse]: 'بلوزة', [FemaleClothing.Dress]: 'فستان', [FemaleClothing.Abaya]: 'عباءة',
                                            [FemaleClothing.HijabAndModest]: 'حجاب وملابس محتشمة', [FemaleClothing.Casual]: 'كاجوال', [FemaleClothing.Formal]: 'رسمي',
                                            [FemaleClothing.Automatic]: 'تلقائي'
                                        }[v] }))}
                                    />
                                )}
                                
                                <CustomSelect
                                    label="الأحذية"
                                    value={config.footwear}
                                    onChange={(value) => handleConfigChange('footwear', value)}
                                    options={footwearOptions}
                                 />
                            </div>
                        )}

                         {config.numImages > 1 && (
                            <RadioButtonGroup
                                label="تناسق الشخصيات"
                                value={config.characterConsistency}
                                onChange={(value) => handleConfigChange('characterConsistency', value)}
                                options={[
                                    { value: CharacterConsistency.Consistent, label: 'نفس الشخصية' },
                                    { value: CharacterConsistency.Varied, label: 'شخصيات مختلفة' },
                                    { value: CharacterConsistency.Automatic, label: 'تلقائي' },
                                ]}
                            />
                         )}
                    </div>
                )}
            </Section>

            <Section title="لمستك الإبداعية" id="creative" openSection={openSection} setOpenSection={setOpenSection}>
                 <div>
                    <label htmlFor="user-prompt" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">فكرتك الإعلانية (إيجابي)</label>
                    <textarea
                        id="user-prompt"
                        value={config.userPrompt}
                        onChange={(e) => handleConfigChange('userPrompt', e.target.value)}
                        placeholder="مثال: اجعل الإعلان في مكان أثري مصري قديم..."
                        className="w-full h-24 p-3 bg-zinc-100/50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition text-zinc-700 dark:text-white"
                    />
                 </div>
                 <div>
                    <label htmlFor="negative-prompt" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">ما الذي لا تريده؟ (سلبي)</label>
                    <textarea
                        id="negative-prompt"
                        value={config.negativePrompt}
                        onChange={(e) => handleConfigChange('negativePrompt', e.target.value)}
                        placeholder="مثال: ألوان باهتة، أيادي مشوهة، وجوه حزينة..."
                        className="w-full h-24 p-3 bg-zinc-100/50 dark:bg-zinc-800/50 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition text-zinc-700 dark:text-white"
                    />
                 </div>
            </Section>
        </div>
    );
};