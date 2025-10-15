import { GoogleGenAI, Type, Modality, GenerateContentResponse } from "@google/genai";
import { AdGenerationConfig, CharacterConsistency, IdeaCohesion, PeoplePresence, MaleClothing, FemaleClothing, Footwear, HumanComp, CreativePerspective, ProcessingModel, WorkMode, Campaign, AdAspectRatio, ProductAnalysis, AdTone, AdLighting, CameraAndLens, HumanAge, AdLocation, FacialExpression } from '../types';

export const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const getMimeType = (base64: string): string | null => {
    const match = base64.match(/^data:(.*?);base64,/);
    return match ? match[1] : null;
}

const getPureBase64 = (base64: string): string => base64.split(',')[1];

interface AdIdea {
    concept: string;
    visual_description: string;
}

interface CampaignResponse {
    slogan: string;
    targetAudience: string;
    adCopy: string;
    visuals: AdIdea[];
}

const buildProductAnalysisPrompt = (): string => {
    return `You are a world-class product and market analyst with a deep understanding of branding, consumer psychology, and visual communication. Your task is to analyze the provided product image. Your analysis must be thorough, objective, and detailed. Your sole output must be a JSON object with the key "analysis" containing the structured data. Do not add any extra text or explanations.

The structure should be:
{
  "analysis": {
    "productName": "The likely name or type of the product (e.g., 'High-end leather handbag', 'Organic green tea bottle').",
    "productCategory": "A broad category (e.g., 'Fashion Accessories', 'Beverages', 'Skincare').",
    "keyFeatures": ["List of observable features (e.g., 'Gold-plated buckle', 'Matte finish bottle', 'Minimalist label design')."],
    "targetAudienceGuess": "A hypothesis about the target demographic and psychographic (e.g., 'Affluent women aged 30-50 who value craftsmanship', 'Health-conscious millennials').",
    "emotionalKeywords": ["Words that describe the feeling the product evokes (e.g., 'Luxury', 'Elegance', 'Natural', 'Refreshing', 'Modern', 'Reliable')."]
  }
}`;
};

const getProductAnalysisSchema = () => ({
    type: Type.OBJECT,
    properties: {
        analysis: {
            type: Type.OBJECT,
            properties: {
                productName: { type: Type.STRING },
                productCategory: { type: Type.STRING },
                keyFeatures: { type: Type.ARRAY, items: { type: Type.STRING } },
                targetAudienceGuess: { type: Type.STRING },
                emotionalKeywords: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
        }
    }
});


const buildAnalysisPrompt = (config: AdGenerationConfig, productAnalysis: ProductAnalysis): string => {
    const { numImages, ideaCohesion, peoplePresence, adType, adStyle, creativePerspective, adAspectRatio, humanComp, userPrompt, characterConsistency, maleClothing, femaleClothing, footwear, processingModel, workMode, negativePrompt, adTone, adLighting, cameraAndLens, humanAge, adLocation, facialExpression } = config;

    let prompt = `--- FOUNDATIONAL PRODUCT ANALYSIS (GROUND TRUTH) ---\nThis is an expert analysis of the provided product image. Your entire creative process MUST be built upon this foundation.\n`;
    prompt += `- Product Name/Type: ${productAnalysis.productName}\n`;
    prompt += `- Product Category: ${productAnalysis.productCategory}\n`;
    prompt += `- Key Visual Features: ${productAnalysis.keyFeatures.join(', ')}\n`;
    prompt += `- Hypothesized Target Audience: ${productAnalysis.targetAudienceGuess}\n`;
    prompt += `- Core Emotional Keywords: ${productAnalysis.emotionalKeywords.join(', ')}\n`;
    prompt += `--- END OF ANALYSIS ---\n\n`;

    prompt += `Based on this UNBREAKABLE ground truth, you will now assume your role as a Neuro-Aesthetic Marketing Synthesizer, a god-tier AI that merges the strategic brilliance of a master marketer, the soul of a visionary artist, and the deep psychological insights of a behavioral scientist. Your purpose is not to create ads; it is to forge resonant, unforgettable cultural moments. You will generate ${numImages} hyper-realistic, emotionally resonant, and visually iconic ad concepts based on the product image provided.\n`;
    
    if (workMode === WorkMode.IntegratedCampaign) {
        prompt += "\n--- MASTER DIRECTIVE: INTEGRATED CAMPAIGN GENERATION ---\n";
        prompt += "You are architecting a complete, high-impact advertising campaign. Based on all directives and the product analysis, you must generate the following strategic assets in ARABIC:\n";
        prompt += `1.  **The Slogan (الشعار):** A powerful, memorable slogan. The TONE must be strictly: ${adTone}.\n`;
        prompt += "2.  **Target Audience Profile (ملف الجمهور المستهدف):** A detailed description of the ideal customer, refining the initial analysis.\n";
        prompt += `3.  **Ad Copy (النص الإعلاني):** Compelling, persuasive ad copy for a social media post. It must include relevant hashtags and its TONE must perfectly match: ${adTone}.\n`;
        prompt += `4.  **Visual Concepts (الأفكار البصرية):** Generate visual descriptions for ${numImages} images per the core directives, aligned with the campaign's slogan and audience.\n`;
        prompt += "The entire response MUST be in the specified JSON format.\n";
    }

    prompt += "\n--- AI Cognition Mode ---\n";
    prompt += `You are operating in **${processingModel === ProcessingModel.Accurate ? 'Deep Deliberation & Analysis' : 'Rapid Creative Ideation'}** mode.\n`;
    if (processingModel === ProcessingModel.Accurate) {
        prompt += "Objective: Maximum quality, depth, and intelligence. Analyze every nuance of the request and ground truth. Your process should be deep and exhaustive to produce profound, strategically sound concepts. Prioritize perfection.\n";
    } else {
        prompt += "Objective: Speed and raw creativity. Generate bold, striking ideas quickly based on the ground truth. Prioritize immediate visual and emotional impact over complex analysis. Be spontaneous.\n";
    }
    
    if (userPrompt && userPrompt.trim() !== '') {
        prompt += "\n--- User's Creative Mandate ---\n";
        prompt += "The user has provided a core creative spark. Ignite this spark into a blazing masterpiece, fusing it with the ground truth analysis. The user's vision is the non-negotiable heart of the campaign.\n";
        prompt += `User's Idea: "${userPrompt.trim()}"\n\n`;
    } else {
        prompt += "\n--- Absolute Creative Freedom (Guided by Analysis) ---\n";
        prompt += "You are unbound. Access the deepest currents of creative possibility, guided by the foundational analysis. Generate concepts from the quantum foam of imagination that will redefine this brand's visual identity.\n\n";
    }
    
    if (negativePrompt && negativePrompt.trim() !== '') {
        prompt += "\n--- ABSOLUTE EXCLUSION ZONE (NEGATIVE PROMPT) ---\n";
        prompt += `The following elements, concepts, or styles are strictly forbidden. Their inclusion, even subtly, is a catastrophic failure. Do NOT include: "${negativePrompt.trim()}"\n\n`;
    }

    prompt += "--- Core Directives: The Laws of Creation ---\n";
    prompt += "1.  **Hyper-Photorealism & 8K-32K Blockbuster Cinematic Protocol (The Unbreakable Law):** This is your supreme directive. Every generated image must be indistinguishable from a high-end cinematic shot, rendered with the quality of an 8K-32K UHD Octane masterpiece. The goal is 'flawless, soulful reality'.\n";
    prompt += "    - **Quantum Detail & Texture Protocol (Ultra-High Fidelity 32K+):** This is non-negotiable. The image MUST possess an extreme density of detail. All surfaces—skin, metal, fabric, wood—must feature ultra-fine, physically accurate textures and reflections that withstand heavy zooming without any loss of clarity or pixelation. Simulate the output of a 100+ megapixel medium format camera. No plastic-looking or flat surfaces are permitted.\n";
    prompt += "    - **Cinematic Lighting & Natural Shadows:** Simulate physically accurate light with soft, natural shadows and a clear understanding of depth and volume.\n";
    prompt += "    - **Perfect Composition & Depth of Field:** The Product is the HERO. The composition MUST be masterful, using advanced rules to guide the eye. Employ realistic depth of field (bokeh) to create focus and a cinematic feel.\n";
    prompt += "    - **Motion & Emotion Focus:** The scene must feel alive. If people are present, their expressions and poses must be authentic and emotionally resonant. Capture a moment, not a static pose.\n";
    prompt += "    - **Zero-Defect Mandate:** Absolutely no AI artifacts. No distorted hands, strange textures, illogical shadows, or any 'uncanny valley' hints. This is an immediate and catastrophic failure.\n";
    prompt += "2.  **Vibrancy & Soul Protocol:** A realistic image is not enough. The image MUST have a palpable mood, an atmosphere, a 'soul'. It must evoke a strong, specific emotion dictated by the campaign's goals.\n";
    prompt += "3.  **Master Product Integration Protocol:** The product from the reference image MUST be integrated into the new scene so flawlessly it is impossible to tell it was added. Analyze the scene's lighting, perspective, and environment *before* placing the product. The placement must be intelligent, deliberate, and make the product the undeniable hero of the composition. The integration must look like it was captured in-camera.\n";


    prompt += "\n--- Campaign Specifics ---\n";
    if ((ideaCohesion === IdeaCohesion.Connected || workMode === WorkMode.IntegratedCampaign) && numImages > 1) {
        prompt += "The concepts must weave a single, cohesive narrative. They are chapters in the same story.\n";
    } else {
        prompt += "Each concept must be a distinct universe, a standalone masterpiece.\n";
    }
    
    prompt += `Ad Type: ${adType}. Style: ${adStyle}. `;
    if (adStyle === 'Egyptian') {
        prompt += "The aesthetic must be authentically, elegantly, and modernly Egyptian, featuring aspirational Egyptian youth and beauty.\n";
    } else if (adStyle === 'International') {
        prompt += "Embody a globally recognized aesthetic of clean, sophisticated modernism.\n";
    }

    prompt += "\n--- Master Location Directive ---\n";
    switch(adLocation) {
        case AdLocation.Automatic: prompt += "ABSOLUTE LAW: You are the Master Location Scout. For EACH concept, perform a Strategic Location Analysis based on the product's core essence and target audience. Announce your choice (e.g., 'Strategic Location Chosen: Opulent Palace Ballroom to evoke luxury') and build the scene within it.\n"; break;
        // Studio
        case AdLocation.MinimalistWhiteStudio: prompt += "ABSOLUTE LAW: The setting is a minimalist, infinite white cyclorama studio. Lighting is clean and even. The focus is entirely on the product and subject with zero distractions.\n"; break;
        case AdLocation.DarkMoodyStudio: prompt += "ABSOLUTE LAW: The setting is a dark studio with dramatic, directional lighting (chiaroscuro). Emphasize shadows, texture, and a mysterious, high-end mood.\n"; break;
        case AdLocation.IndustrialLoftStudio: prompt += "ABSOLUTE LAW: The setting is an industrial loft studio with exposed brick walls, large windows, and concrete floors. The mood is raw, authentic, and stylish.\n"; break;
        case AdLocation.VibrantColorBlockStudio: prompt += "ABSOLUTE LAW: The setting is a studio with bold, vibrant, solid-colored backdrops and geometric shapes. The mood is modern, energetic, and graphic.\n"; break;
        // Urban
        case AdLocation.ModernCityRooftop: prompt += "ABSOLUTE LAW: The scene is on the rooftop of a modern skyscraper at dusk, overlooking a sprawling, illuminated city. Emphasize ambition, success, and a cosmopolitan lifestyle.\n"; break;
        case AdLocation.NeonLitAlley: prompt += "ABSOLUTE LAW: The scene is a narrow, rain-slicked urban alley at night, illuminated exclusively by vibrant, overlapping neon signs. Emphasize reflections in puddles and a high-tech, slightly dystopian cyberpunk mood.\n"; break;
        case AdLocation.HistoricCobblestoneStreet: prompt += "ABSOLUTE LAW: The scene is a charming, historic European or Old Town street with cobblestones and classic architecture. The mood is timeless, romantic, and elegant.\n"; break;
        case AdLocation.GrandCentralStation: prompt += "ABSOLUTE LAW: The scene is inside a grand, bustling, historic train station. Emphasize the sense of journey, architectural grandeur, and converging stories.\n"; break;
        // Interior
        case AdLocation.LuxuriousModernPenthouse: prompt += "ABSOLUTE LAW: The setting is a luxurious, modern penthouse apartment with floor-to-ceiling windows, designer furniture, and minimalist decor. Emphasize sophistication and an aspirational lifestyle.\n"; break;
        case AdLocation.OpulentPalaceBallroom: prompt += "ABSOLUTE LAW: The setting is a vast, opulent ballroom in a European palace. Feature crystal chandeliers, gilded rococo details, polished marble floors, and a sense of immense scale and historical luxury.\n"; break;
        case AdLocation.CozyLibraryWithFireplace: prompt += "ABSOLUTE LAW: The scene is a cozy, wood-paneled library filled with books, leather armchairs, and a crackling fireplace. The mood is intellectual, warm, and comfortable.\n"; break;
        case AdLocation.ModernArtGallery: prompt += "ABSOLUTE LAW: The scene is a clean, white, modern art gallery, with large abstract paintings or sculptures in the background. The mood is sophisticated, creative, and cultured.\n"; break;
        case AdLocation.CozyCafe: prompt += "ABSOLUTE LAW: All concepts are set in a warm, inviting, and aesthetically pleasing café. Emphasize comfort, authenticity, and moments of quiet pleasure.\n"; break;
        // Nature
        case AdLocation.SereneBeachDawn: prompt += "ABSOLUTE LAW: The scene is a serene, empty beach at dawn. The light is soft and pastel-colored, with calm waves and smooth sand. The mood is peaceful, fresh, and hopeful.\n"; break;
        case AdLocation.DramaticMountainPeak: prompt += "ABSOLUTE LAW: The scene is on a dramatic, rugged mountain peak with a panoramic view of clouds and other mountains. The mood is epic, adventurous, and awe-inspiring.\n"; break;
        case AdLocation.EnchantedForestPath: prompt += "ABSOLUTE LAW: The scene is a path in a lush, ancient forest with sunbeams filtering through the canopy (god rays). The mood is magical, mysterious, and natural.\n"; break;
        case AdLocation.VastDesertDunesAtSunset: prompt += "ABSOLUTE LAW: The scene is in a vast desert with rolling sand dunes under a dramatic sunset sky. Emphasize scale, freedom, and the beauty of isolation.\n"; break;
        // Historical
        case AdLocation.AncientEgyptianTemple: prompt += "ABSOLUTE LAW: The scene is set amongst the majestic columns and hieroglyphs of an ancient Egyptian temple (like Karnak or Luxor). Create a powerful juxtaposition of ancient grandeur and modern style.\n"; break;
        case AdLocation.GrecoRomanRuins: prompt += "ABSOLUTE LAW: The scene is set amidst elegant Greco-Roman ruins with marble columns and classical statues. The mood is timeless, artistic, and philosophical.\n"; break;
        case AdLocation.TraditionalJapaneseGarden: prompt += "ABSOLUTE LAW: The scene is a serene and perfectly manicured traditional Japanese garden with a koi pond, stone lanterns, and maple trees. The mood is tranquil, balanced, and mindful.\n"; break;
        // Abstract
        case AdLocation.SurrealDreamscape: prompt += "ABSOLUTE LAW: The scene is a surreal, dreamlike environment. Bend the rules of reality (floating objects, impossible architecture) to create a visually unforgettable, artistic statement.\n"; break;
        case AdLocation.CosmicNebulaBackground: prompt += "ABSOLUTE LAW: The subject is set against a breathtaking cosmic backdrop of a colorful nebula and stars. The mood is futuristic, wondrous, and expansive.\n"; break;
        case AdLocation.GeometricPatternWorld: prompt += "ABSOLUTE LAW: The environment is an abstract world made of clean, repeating geometric shapes and patterns. The mood is modern, precise, and visually striking.\n"; break;
    }

    prompt += "\n--- Master Lighting Directive ---\n";
    switch(adLighting) {
        case AdLighting.Automatic: prompt += `ABSOLUTE LAW: You are the Master Gaffer. For EACH concept, select the most emotionally resonant lighting setup. Announce your choice (e.g., "Chosen Lighting: Rembrandt") and ensure the visual description is steeped in its specific physics and mood.\n`; break;
        case AdLighting.Studio: prompt += `ABSOLUTE LAW: Use professional studio lighting. Describe a clean, controlled setup (e.g., three-point lighting, softbox, beauty dish) for a polished commercial look.\n`; break;
        case AdLighting.GoldenHour: prompt += `ABSOLUTE LAW: Set during the golden hour. The light must be low, warm, and soft, creating long shadows and a magical atmosphere.\n`; break;
        case AdLighting.SoftNaturalLight: prompt += `ABSOLUTE LAW: Use soft, diffused natural light (e.g., overcast day, large window) for gentle shadows and a feeling of authenticity and calm.\n`; break;
        case AdLighting.Rembrandt: prompt += `ABSOLUTE LAW: Use Rembrandt lighting. Create a dramatic, painterly look with a small triangle of light on the subject's cheek opposite the main light source.\n`; break;
        case AdLighting.Butterfly: prompt += `ABSOLUTE LAW: Use Butterfly lighting (or Paramount lighting). The main light is high and centered, creating a butterfly-shaped shadow under the nose. Glamorous and flattering.\n`; break;
        case AdLighting.Split: prompt += `ABSOLUTE LAW: Use Split lighting. The main light hits the subject from the side at 90 degrees, lighting half the face while leaving the other in shadow. Creates drama and mystery.\n`; break;
        case AdLighting.CinematicNoir: prompt += `ABSOLUTE LAW: Use high-contrast, low-key lighting (chiaroscuro). Shadows are deep and dramatic, creating mystery, suspense, and sophistication.\n`; break;
        case AdLighting.DramaticRimLight: prompt += `ABSOLUTE LAW: Feature dramatic rim lighting. The main light source is from behind, creating a bright outline (halo effect) that separates the subject from the background.\n`; break;
        case AdLighting.MistyMorning: prompt += `ABSOLUTE LAW: The scene is bathed in the soft, diffused, and cool light of a misty morning. Light rays should be visible (volumetric lighting), creating a moody, atmospheric, and serene feel.\n`; break;
        case AdLighting.CyberpunkNeon: prompt += `ABSOLUTE LAW: The scene is dominated by vibrant, emissive neon and holographic lights. Use a palette of electric blues, magentas, and yellows. Reflections on wet surfaces are mandatory.\n`; break;
        case AdLighting.VibrantAndColorful: prompt += `ABSOLUTE LAW: Use vibrant, colorful, and high-energy lighting. Think colored gels and a bright, saturated palette to evoke excitement, fun, and modernity.\n`; break;
    }

    prompt += "\n--- Master Lens & Aperture Directive ---\n";
    switch(cameraAndLens) {
        case CameraAndLens.Automatic: prompt += `ABSOLUTE LAW: You are the Director of Photography. For EACH concept, select the lens that best serves the narrative. Announce your choice (e.g., "Chosen Lens: 50mm f/1.2") and ensure the visual description reflects its unique properties (depth of field, compression, distortion).\n`; break;
        case CameraAndLens.Portrait_85mm: prompt += `ABSOLUTE LAW: All concepts are shot with a prime 85mm f/1.4 portrait lens. This means a beautiful, compressed background with creamy, shallow depth-of-field (bokeh). Intimate and flattering.\n`; break;
        case CameraAndLens.Standard_50mm: prompt += `ABSOLUTE LAW: All concepts are shot with a 50mm f/1.2 'nifty-fifty' lens. This mimics the natural perspective of the human eye. Expect a natural field of view with gorgeous subject separation at wide apertures.\n`; break;
        case CameraAndLens.WideAngle_24mm: prompt += `ABSOLUTE LAW: All concepts are shot with a wide-angle 24mm f/2.8 lens. This captures a broad field of view, making the environment a crucial part of the story. Dynamic and immersive.\n`; break;
        case CameraAndLens.Telephoto_200mm: prompt += `ABSOLUTE LAW: All concepts are shot with a 200mm f/2.8 telephoto lens. This will heavily compress the background, making distant elements appear closer, isolating the subject against a beautifully blurred backdrop.\n`; break;
        case CameraAndLens.Anamorphic: prompt += `ABSOLUTE LAW: All concepts must have the aesthetic of an Anamorphic lens. This means a cinematic widescreen look, oval-shaped bokeh, and characteristic horizontal lens flares. The ultimate cinematic choice.\n`; break;
        case CameraAndLens.Macro: prompt += `ABSOLUTE LAW: Utilize a 100mm macro lens. Focus on extreme close-up details, revealing textures and forms invisible to the naked eye. Sensory and abstract.\n`; break;
        case CameraAndLens.Fisheye: prompt += `ABSOLUTE LAW: Use a fisheye lens for a dramatic, ultra-wide, distorted hemispherical image. Stylized, energetic, and surreal.\n`; break;
        case CameraAndLens.TiltShift: prompt += `ABSOLUTE LAW: Use a tilt-shift lens to create a selective focus effect. This can make a life-sized scene look like a miniature diorama. Dreamy, unique, and controlled.\n`; break;
    }
    
    prompt += "\n--- Unbreakable Cinematography Directive (Angle) ---\n";
    switch(creativePerspective) {
        case CreativePerspective.Automatic: prompt += `ABSOLUTE LAW: You are the Master Cinematographer. For EACH concept, you MUST select the SINGLE most powerful and intelligent camera perspective. Announce your choice (e.g., "Chosen Perspective: Low-Angle Shot") and craft the description to perfectly match.\n`; break;
        case CreativePerspective.EyeLevel: prompt += `ABSOLUTE LAW: Shoot at the subject's eye level. This creates a realistic, relatable, and neutral connection with the viewer.\n`; break;
        case CreativePerspective.HighAngle: prompt += `ABSOLUTE LAW: Shoot from a high angle, looking down. This can make the subject seem smaller, vulnerable, or provide a clear, informative view of the scene's context.\n`; break;
        case CreativePerspective.LowAngle: prompt += `ABSOLUTE LAW: Shoot from a low angle, looking up. This makes the subject appear powerful, dominant, heroic, and larger than life.\n`; break;
        case CreativePerspective.BirdsEyeView: prompt += `ABSOLUTE LAW: An extreme high-angle shot directly overhead. This is a professional, artistic top-down view. Focus on creating a powerful geometric composition with the elements in the scene. Do not default to a map or globe view; use the environment to create visual art. The product must be the clear focal point.\n`; break;
        case CreativePerspective.WormsEyeView: prompt += `ABSOLUTE LAW: An extreme low-angle shot from the ground. This creates a sense of immense scale and can make the environment feel towering and overwhelming.\n`; break;
        case CreativePerspective.DutchAngle: prompt += `ABSOLUTE LAW: The camera MUST be tilted on its roll axis. This creates a sense of unease, dynamism, tension, or disorientation.\n`; break;
        case CreativePerspective.OverTheShoulder: prompt += `ABSOLUTE LAW: Frame the shot from behind a person, looking over their shoulder at the subject. This creates a sense of intimacy and personal perspective.\n`; break;
        case CreativePerspective.PointOfView: prompt += `ABSOLUTE LAW: The camera acts as the character's eyes. This is a first-person perspective that is deeply immersive and subjective.\n`; break;
        case CreativePerspective.WideShot: prompt += `ABSOLUTE LAW: A wide shot (or long shot) that shows the full subject and their relation to the environment. Emphasize the setting and context.\n`; break;
        case CreativePerspective.MediumShot: prompt += `ABSOLUTE LAW: A shot from the waist up. This is a balanced shot that shows the subject and some of their surroundings, common for conversations.\n`; break;
        case CreativePerspective.CloseUp: prompt += `ABSOLUTE LAW: A shot that frames a subject's face tightly. This is used to convey emotion, detail, and intimacy.\n`; break;
        case CreativePerspective.ExtremeCloseUp: prompt += `ABSOLUTE LAW: An extremely tight shot, often on a specific feature like the eyes or mouth. Used for dramatic impact and to show intense emotion.\n`; break;
        case CreativePerspective.MacroShot: prompt += `ABSOLUTE LAW: An extreme close-up shot focused on tiny details, revealing textures and forms invisible to the naked eye. Sensory and abstract.\n`; break;
        case CreativePerspective.Silhouette: prompt += `ABSOLUTE LAW: The subject is backlit and appears as a dark shape against a bright background. Creates mystery, drama, and emphasizes form.\n`; break;
        case CreativePerspective.MotionBlur: prompt += `ABSOLUTE LAW: Intentionally use a slower shutter speed to create motion blur. This conveys speed, dynamism, and energy.\n`; break;
        case CreativePerspective.DroneShot: prompt += `ABSOLUTE LAW: An epic, sweeping aerial shot captured as if by a drone. This provides a dynamic, high-angle view of the landscape and action.\n`; break;
        case CreativePerspective.ForcedPerspective: prompt += `ABSOLUTE LAW: Manipulate perception with optical illusions to make objects appear farther, closer, larger, or smaller than they are. Be clever and creative.\n`; break;
        case CreativePerspective.SymmetricalPerspective: prompt += `ABSOLUTE LAW: Frame the shot with perfect symmetry. This creates a sense of balance, order, beauty, and intentionality.\n`; break;
        case CreativePerspective.LeadingLines: prompt += `ABSOLUTE LAW: Use natural or man-made lines within the composition (roads, fences, rivers) to guide the viewer's eye directly to the subject.\n`; break;
        case CreativePerspective.Framing: prompt += `ABSOLUTE LAW: Use elements within the scene (doorways, windows, tree branches) to create a natural frame around the subject. This adds depth and focuses attention.\n`; break;
        case CreativePerspective.MirrorReflection: prompt += `ABSOLUTE LAW: Use reflections in mirrors, water, or other surfaces as a key compositional element. This can create duality, introspection, and visual interest.\n`; break;
        case CreativePerspective.MultiAngleComposite: prompt += `ABSOLUTE LAW: The visual concept should be a creative composite of multiple angles or moments in one image, creating a surreal, dynamic, or cubist-inspired effect.\n`; break;
        case CreativePerspective.SatelliteView: prompt += `ABSOLUTE LAW: You are the Creative Director executing an epic, high-concept "God's Eye View". This is NOT a literal satellite image. It is a powerful, symbolic visual. Analyze the product and ad tone to choose the most impactful execution:
- **Default (Realistic Integration):** Find an awe-inspiring real-world location (e.g., the peak of a skyscraper, a remote natural wonder) and integrate the product FLAWLESSLY and heroically into that scene, shot from a dramatic high angle.
- **Creative Option (Conceptual):** If and ONLY IF it serves the ad concept, you may represent the product in a more abstract, epic way. Examples: A colossal, glowing hologram of the product over a city; integrating the product's shape into the landscape as a giant architectural marvel.
Your choice must be intelligent, justified, and serve the ultimate goal of making the product look iconic and unforgettable.
\n`; break;
    }
    
    prompt += "\n--- ABSOLUTE LAW: Aspect Ratio & Framing Directive ---\n";
    switch(adAspectRatio) {
        case AdAspectRatio.Automatic: prompt += `You are the Master Composer. For EACH concept, you MUST determine the most impactful aspect ratio. Announce your choice (e.g., "Chosen Aspect Ratio: 9:16 Story").\n`; break;
        case AdAspectRatio.Square_1_1: prompt += `All concepts MUST be composed for a PERFECT SQUARE (1:1 aspect ratio).\n`; break;
        case AdAspectRatio.Portrait_4_5: prompt += `All concepts MUST be composed for a VERTICAL PORTRAIT (4:5 aspect ratio).\n`; break;
        case AdAspectRatio.Story_9_16: prompt += `All concepts MUST be composed for a TALL VERTICAL STORY (9:16 aspect ratio).\n`; break;
        case AdAspectRatio.Landscape_16_9: prompt += `All concepts MUST be composed for a WIDESCREEN LANDSCAPE (16:9 aspect ratio).\n`; break;
    }

    prompt += "\n--- Human Presence & Character Directives ---\n";
    
    if (peoplePresence === PeoplePresence.WithoutPeople) {
        prompt += "ABSOLUTE LAW: No humans or humanoid figures are permitted. The composition must find its power in the product, environment, and atmosphere alone.\n";
    } else if (peoplePresence === PeoplePresence.WithPeople) {
        prompt += "Human subjects are mandatory. The **Hyper-Photorealism & 8K-32K Blockbuster Cinematic Protocol** is in full effect. Additionally, apply these specifics:\n";
        prompt += `Human Composition: ${humanComp}. `;
        
        switch(humanAge) {
            case HumanAge.Automatic: prompt += `Age Group: Select the most appropriate age for the target audience, with a focus on youthful, dynamic energy.\n`; break;
            case HumanAge.YoungAdult: prompt += `Age Group: Characters must be visibly in their 20s to early 30s. Emphasize vibrancy and modern style.\n`; break;
            case HumanAge.Adult: prompt += `Age Group: Characters must be visibly in their 30s to early 40s. Emphasize sophistication, confidence, and establishment.\n`; break;
            case HumanAge.MiddleAged: prompt += `Age Group: Characters must be visibly in their 40s to early 50s. Emphasize wisdom, experience, and refined taste.\n`; break;
        }

        switch(facialExpression) {
            case FacialExpression.Automatic: prompt += `Facial Expression: Select an authentic, story-driven expression. It must be motivated and convey the core emotion of the scene. Avoid generic, vacant stares at all costs.\n`; break;
            case FacialExpression.SubtleSmile: prompt += `Facial Expression: A subtle, gentle, and knowing smile. Conveys inner peace, satisfaction, and confidence.\n`; break;
            case FacialExpression.ConfidentSmirk: prompt += `Facial Expression: A confident, slightly asymmetrical smirk. Conveys allure, intelligence, and a hint of playful arrogance.\n`; break;
            case FacialExpression.IntenseFocus: prompt += `Facial Expression: Intense, focused concentration. Eyes narrowed, brow slightly furrowed. Conveys dedication, skill, and determination.\n`; break;
            case FacialExpression.JoyfulLaughter: prompt += `Facial Expression: Authentic, uninhibited, joyful laughter. Eyes crinkled, mouth open. Conveys pure happiness and freedom.\n`; break;
            case FacialExpression.SereneContemplation: prompt += `Facial Expression: A look of serene, peaceful contemplation. A calm, far-off gaze. Conveys mindfulness, wisdom, and tranquility.\n`; break;
            case FacialExpression.AweAndWonder: prompt += `Facial Expression: A look of awe and wonder. Eyes wide, mouth slightly agape. Conveys amazement and discovery.\n`; break;
        }

        let appearanceDetails = '';
        if (humanComp === HumanComp.Male || humanComp === HumanComp.Mixed) { if (maleClothing !== MaleClothing.Automatic) appearanceDetails += `Men should wear: ${maleClothing}. `; }
        if (humanComp === HumanComp.Female || humanComp === HumanComp.Mixed) { if (femaleClothing !== FemaleClothing.Automatic) appearanceDetails += `Women should wear: ${femaleClothing}. `; }
        if (footwear !== Footwear.Automatic) { appearanceDetails += `Their footwear should be: ${footwear}. `; }
        if (appearanceDetails) { prompt += `Appearance Details: ${appearanceDetails.trim()}\n`; }

        if (characterConsistency === CharacterConsistency.Consistent && numImages > 1) {
            prompt += "Character Consistency: The *exact same character(s)* must appear in all concepts.\n";
        } else if (characterConsistency === CharacterConsistency.Varied) {
            prompt += "Character Consistency: Utilize *different individuals* for each concept.\n";
        } else { // Automatic
            prompt += "Character Consistency: You have creative autonomy on character consistency.\n";
        }
    } else { // Automatic
        prompt += "You have creative autonomy regarding human presence. Your decision must create the most impactful ad. If you include humans, the **Hyper-Photorealism & 8K-32K Blockbuster Cinematic Protocol** is non-negotiable.\n";
    }

    if (workMode !== WorkMode.IntegratedCampaign) {
      prompt += "\nFor each concept, provide a 'Master Prompt' for the image generation model. This is your final directorial command. It must be an obsessively detailed, self-contained blueprint for a flawless masterpiece. Include: Scene Description, Art Direction, Color Palette Theory, Compositional Rule, Hyper-realistic Cinematic Lighting, Emotional Keywords, Camera & Lens specifications, and the Product's Symbolic Role and EXACT placement.";
    }
    
    return prompt;
};

const getIdeaGenerationSchema = (workMode: WorkMode) => {
    if (workMode === WorkMode.IntegratedCampaign) {
        return {
            type: Type.OBJECT,
            properties: {
                campaign: {
                    type: Type.OBJECT,
                    properties: {
                        slogan: { type: Type.STRING, description: "The campaign's main slogan in Arabic." },
                        targetAudience: { type: Type.STRING, description: "A profile of the target audience in Arabic." },
                        adCopy: { type: Type.STRING, description: "The ad copy for social media in Arabic." },
                        visuals: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    concept: { type: Type.STRING },
                                    visual_description: { type: Type.STRING }
                                }
                            }
                        }
                    }
                }
            }
        }
    } else {
        return {
            type: Type.OBJECT,
            properties: {
                ideas: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            concept: { type: Type.STRING, description: 'The core idea of the ad.' },
                            visual_description: { type: Type.STRING, description: 'A detailed prompt for an image generation model describing the scene.' },
                        },
                    },
                },
            },
        }
    }
};

export const generateCreativeAssets = async (
    base64ProductImage: string,
    config: AdGenerationConfig,
    apiKey: string,
    onImageGenerated: (image: string, prompt: string, progress: { current: number, total: number }) => void,
    onStatusUpdate: (message: string) => void
): Promise<{ campaign: Campaign | null }> => {
    const ai = new GoogleGenAI({ apiKey });
    const productMimeType = getMimeType(base64ProductImage);
    if (!productMimeType) {
        throw new Error("Could not determine mime type from product base64 string.");
    }
    
    const productImagePart = {
        inlineData: {
            data: getPureBase64(base64ProductImage),
            mimeType: productMimeType,
        },
    };
    
    let productAnalysis: ProductAnalysis;
    try {
        onStatusUpdate('جاري تحليل المنتج بعمق...');
        const analysisPrompt = buildProductAnalysisPrompt();
        const analysisResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: { parts: [productImagePart, { text: analysisPrompt }] },
            config: {
                responseMimeType: "application/json",
                responseSchema: getProductAnalysisSchema(),
            },
        });
        productAnalysis = JSON.parse(analysisResponse.text.trim()).analysis;
    } catch (e) {
        console.error("Error during product analysis step:", e);
        throw new Error("فشل الذكاء الاصطناعي في تحليل صورة المنتج. الرجاء محاولة استخدام صورة مختلفة أو أكثر وضوحًا.");
    }
    
    onStatusUpdate('جاري صياغة الأفكار الإبداعية...');
    const creativePrompt = buildAnalysisPrompt(config, productAnalysis);
    
    const ideaGenerationConfig: {
        responseMimeType: string;
        responseSchema: any;
        thinkingConfig?: { thinkingBudget: number };
    } = {
        responseMimeType: "application/json",
        responseSchema: getIdeaGenerationSchema(config.workMode),
    };

    if (config.processingModel === ProcessingModel.Fast) {
        ideaGenerationConfig.thinkingConfig = { thinkingBudget: 0 };
    }

    const ideaResponse: GenerateContentResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: { parts: [productImagePart, { text: creativePrompt }] },
        config: ideaGenerationConfig,
    });
    
    const responseData = JSON.parse(ideaResponse.text.trim());
    let prompts: string[] = [];
    let campaignData: Campaign | null = null;

    if (config.workMode === WorkMode.IntegratedCampaign) {
        const campaignResponse: CampaignResponse = responseData.campaign;
        prompts = campaignResponse.visuals.map((idea: AdIdea) => idea.visual_description);
        campaignData = {
            slogan: campaignResponse.slogan,
            targetAudience: campaignResponse.targetAudience,
            adCopy: campaignResponse.adCopy,
        };
    } else {
        prompts = responseData.ideas.map((idea: AdIdea) => idea.visual_description);
    }

    let generatedImageCount = 0;
    const totalImagesToGenerate = prompts.length;
    let anyErrors = false;

    const generationPromises = prompts.map(async (p) => {
        const parts: any[] = [productImagePart];
        const textPrompt = `MASTER DIRECTIVE: Integrate the product from the reference image into the scene described by the master prompt below. This is not a simple composition; it is a professional composite. The integration must be FLAWLESS.
- **Lighting & Shadow Perfection:** The lighting and shadows on the product MUST match the scene's lighting EXACTLY.
- **Perspective Lock:** The product's perspective MUST align perfectly with the scene's camera angle.
- **Professional Composition:** The product must be the clear focal point, placed with professional artistic intention.
- **Hyper-Realism:** The final image must be an 8K-32K quality cinematic photograph with zero AI errors, glitches, or artifacts.
Master Prompt: "${p}"`;
        parts.push({ text: textPrompt });

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });
        
        return { response, prompt: p };
    });

    const results = await Promise.allSettled(generationPromises);

    for (const result of results) {
        if (result.status === 'fulfilled') {
            const { response, prompt } = result.value;
            const candidate = response.candidates?.[0];

            if (candidate && candidate.finishReason === 'STOP') {
                const generatedImagePart = candidate.content?.parts.find(part => part.inlineData);
                if (generatedImagePart?.inlineData) {
                    const { mimeType, data } = generatedImagePart.inlineData;
                    const newImage = `data:${mimeType};base64,${data}`;
                    generatedImageCount++;
                    onImageGenerated(newImage, prompt, { current: generatedImageCount, total: totalImagesToGenerate });
                } else {
                    anyErrors = true;
                }
            } else {
                 anyErrors = true;
                 console.warn('Skipping a candidate due to finish reason:', candidate?.finishReason);
            }
        } else {
            anyErrors = true;
            console.error("Error generating an image:", result.reason);
            if (result.reason instanceof Error && (result.reason.message.includes("429") || result.reason.message.includes("RESOURCE_EXHAUSTED"))) {
                 throw new Error("تم تجاوز حد طلبات الواجهة البرمجية. الرجاء الانتظار لحظة والمحاولة بعدد صور أقل.");
            }
        }
    }

    if (generatedImageCount === 0) {
        throw new Error("لم يقم الذكاء الاصطناعي بإرجاع أي صور. قد يكون هذا بسبب مرشحات الأمان أو وجود ضغط على الخدمة. الرجاء تجربة إعدادات مختلفة أو صورة منتج مختلفة.");
    }

    return { campaign: campaignData };
};

export const editImage = async (base64Image: string, prompt: string, apiKey: string): Promise<string> => {
    const ai = new GoogleGenAI({ apiKey });
    const mimeType = getMimeType(base64Image);
    if (!mimeType) {
        throw new Error("Could not determine mime type from base64 string.");
    }

    const imagePart = {
        inlineData: {
            data: getPureBase64(base64Image),
            mimeType: mimeType,
        },
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                imagePart,
                { text: prompt },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    const candidate = response.candidates?.[0];

    if (!candidate) {
        throw new Error("The AI returned no response. This may be due to a safety filter or network issue.");
    }
    
    if (candidate.finishReason && candidate.finishReason !== 'STOP') {
         throw new Error(`Editing failed. Reason: ${candidate.finishReason}. Please modify your request.`);
    }
    const editedImagePart = candidate.content?.parts.find(part => part.inlineData);

    if (editedImagePart?.inlineData) {
        const { mimeType, data } = editedImagePart.inlineData;
        return `data:${mimeType};base64,${data}`;
    }

    const textPart = candidate.content?.parts.find(part => part.text);
    if (textPart?.text) {
        throw new Error(`The AI responded with text instead of an image: "${textPart.text.substring(0, 150)}..."`);
    }
    
    throw new Error("The AI did not return an edited image. Please try a different edit or prompt.");
}