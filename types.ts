export enum WorkMode {
  SmartAutomatic = 'SmartAutomatic',
  IntegratedCampaign = 'IntegratedCampaign',
  CreativeText = 'CreativeText',
}

export interface Campaign {
    slogan: string;
    targetAudience: string;
    adCopy: string;
}

export interface ApiKey {
    name: string;
    key: string;
}

export interface ProductAnalysis {
    productName: string;
    productCategory: string;
    keyFeatures: string[];
    targetAudienceGuess: string;
    emotionalKeywords: string[];
}

export enum IdeaCohesion {
  Connected = 'Connected',
  Different = 'Different',
}

export enum PeoplePresence {
  WithPeople = 'WithPeople',
  WithoutPeople = 'WithoutPeople',
  Automatic = 'Automatic',
}

export enum AdType {
  Product = 'Product',
  Cosmetic = 'Cosmetic',
  Electronics = 'Electronics',
  Clothing = 'Clothing',
  Food = 'Food',
  Services = 'Services',
  Medical = 'Medical',
  PersonalBrand = 'PersonalBrand',
  Automatic = 'Automatic',
}

export enum AdStyle {
  Realistic = 'Realistic',
  Fantasy = 'Fantasy',
  Simple = 'Simple',
  Luxurious = 'Luxurious',
  Egyptian = 'Egyptian',
  International = 'International',
  Automatic = 'Automatic',
}

export enum CreativePerspective {
    Automatic = 'Automatic',
    EyeLevel = 'EyeLevel',
    HighAngle = 'HighAngle',
    LowAngle = 'LowAngle',
    BirdsEyeView = 'BirdsEyeView',
    WormsEyeView = 'WormsEyeView',
    DutchAngle = 'DutchAngle',
    OverTheShoulder = 'OverTheShoulder',
    PointOfView = 'PointOfView',
    WideShot = 'WideShot',
    MediumShot = 'MediumShot',
    CloseUp = 'CloseUp',
    ExtremeCloseUp = 'ExtremeCloseUp',
    MacroShot = 'MacroShot',
    Silhouette = 'Silhouette',
    MotionBlur = 'MotionBlur',
    DroneShot = 'DroneShot',
    ForcedPerspective = 'ForcedPerspective',
    SymmetricalPerspective = 'SymmetricalPerspective',
    LeadingLines = 'LeadingLines',
    Framing = 'Framing',
    MirrorReflection = 'MirrorReflection',
    MultiAngleComposite = 'MultiAngleComposite',
    SatelliteView = 'SatelliteView',
}


export enum HumanComp {
  Male = 'Male',
  Female = 'Female',
  Mixed = 'Mixed',
  Automatic = 'Automatic',
}

export enum MaleClothing {
    TShirt = 'TShirt',
    Shirt = 'Shirt',
    Polo = 'Polo',
    Suit = 'Suit',
    Hoodie = 'Hoodie',
    Jacket = 'Jacket',
    Automatic = 'Automatic',
}

export enum FemaleClothing {
    Blouse = 'Blouse',
    Dress = 'Dress',
    Abaya = 'Abaya',
    HijabAndModest = 'HijabAndModest',
    Casual = 'Casual',
    Formal = 'Formal',
    Automatic = 'Automatic',
}

export enum Footwear {
    Sneakers = 'Sneakers',
    FormalShoes = 'FormalShoes',
    Sandals = 'Sandals',
    Boots = 'Boots',
    Slippers = 'Slippers',
    Heels = 'Heels',
    Automatic = 'Automatic',
}

export enum ProcessingModel {
    Fast = 'Fast',
    Accurate = 'Accurate',
}

export enum CharacterConsistency {
  Consistent = 'Consistent',
  Varied = 'Varied',
  Automatic = 'Automatic',
}

export enum AdAspectRatio {
    Automatic = 'Automatic',
    Square_1_1 = 'Square_1_1',
    Portrait_4_5 = 'Portrait_4_5',
    Story_9_16 = 'Story_9_16',
    Landscape_16_9 = 'Landscape_16_9',
}

export enum AdTone {
    Professional = 'Professional',
    Friendly = 'Friendly',
    Humorous = 'Humorous',
    Luxurious = 'Luxurious',
    Urgent = 'Urgent',
    Inspirational = 'Inspirational',
    Automatic = 'Automatic',
}

// v3.0 Upgrade: Expanded Cinematic Lighting
export enum AdLighting {
    Automatic = 'Automatic',
    Studio = 'Studio',
    GoldenHour = 'GoldenHour',
    SoftNaturalLight = 'SoftNaturalLight',
    Rembrandt = 'Rembrandt',
    Butterfly = 'Butterfly',
    Split = 'Split',
    CinematicNoir = 'CinematicNoir',
    DramaticRimLight = 'DramaticRimLight',
    MistyMorning = 'MistyMorning',
    CyberpunkNeon = 'CyberpunkNeon',
    VibrantAndColorful = 'VibrantAndColorful',
}

// v3.0 Upgrade: Expanded Professional Camera & Lens
export enum CameraAndLens {
    Automatic = 'Automatic',
    Portrait_85mm = 'Portrait_85mm',
    Standard_50mm = 'Standard_50mm',
    WideAngle_24mm = 'WideAngle_24mm',
    Telephoto_200mm = 'Telephoto_200mm',
    Anamorphic = 'Anamorphic',
    Macro = 'Macro',
    Fisheye = 'Fisheye',
    TiltShift = 'TiltShift',
}

// v3.0 New: Human Age Control
export enum HumanAge {
    Automatic = 'Automatic',
    YoungAdult = 'YoungAdult', // 20-30
    Adult = 'Adult', // 30-40
    MiddleAged = 'MiddleAged', // 40-50
}

// v4.0 Upgrade: Master Location Scout Library
export enum AdLocation {
    Automatic = 'Automatic',
    // --- Studio Setups ---
    MinimalistWhiteStudio = 'MinimalistWhiteStudio',
    DarkMoodyStudio = 'DarkMoodyStudio',
    IndustrialLoftStudio = 'IndustrialLoftStudio',
    VibrantColorBlockStudio = 'VibrantColorBlockStudio',
    // --- Urban Environments ---
    ModernCityRooftop = 'ModernCityRooftop',
    NeonLitAlley = 'NeonLitAlley',
    HistoricCobblestoneStreet = 'HistoricCobblestoneStreet',
    GrandCentralStation = 'GrandCentralStation',
    // --- Interior Spaces ---
    LuxuriousModernPenthouse = 'LuxuriousModernPenthouse',
    OpulentPalaceBallroom = 'OpulentPalaceBallroom',
    CozyLibraryWithFireplace = 'CozyLibraryWithFireplace',
    ModernArtGallery = 'ModernArtGallery',
    CozyCafe = 'CozyCafe',
    // --- Natural Landscapes ---
    SereneBeachDawn = 'SereneBeachDawn',
    DramaticMountainPeak = 'DramaticMountainPeak',
    EnchantedForestPath = 'EnchantedForestPath',
    VastDesertDunesAtSunset = 'VastDesertDunesAtSunset',
    // --- Historical & Cultural ---
    AncientEgyptianTemple = 'AncientEgyptianTemple',
    GrecoRomanRuins = 'GrecoRomanRuins',
    TraditionalJapaneseGarden = 'TraditionalJapaneseGarden',
    // --- Abstract & Surreal ---
    SurrealDreamscape = 'SurrealDreamscape',
    CosmicNebulaBackground = 'CosmicNebulaBackground',
    GeometricPatternWorld = 'GeometricPatternWorld',
}

// v3.0 New: Facial Expression Control
export enum FacialExpression {
    Automatic = 'Automatic',
    SubtleSmile = 'SubtleSmile',
    ConfidentSmirk = 'ConfidentSmirk',
    IntenseFocus = 'IntenseFocus',
    JoyfulLaughter = 'JoyfulLaughter',
    SereneContemplation = 'SereneContemplation',
    AweAndWonder = 'AweAndWonder',
}


export interface AdGenerationConfig {
  numImages: number;
  ideaCohesion: IdeaCohesion;
  peoplePresence: PeoplePresence;
  adType: AdType;
  adStyle: AdStyle;
  creativePerspective: CreativePerspective;
  adAspectRatio: AdAspectRatio;
  humanComp: HumanComp;
  userPrompt: string;
  characterConsistency: CharacterConsistency;
  processingModel: ProcessingModel;
  maleClothing: MaleClothing;
  femaleClothing: FemaleClothing;
  footwear: Footwear;
  workMode: WorkMode;
  negativePrompt: string;
  adTone: AdTone;
  adLighting: AdLighting;
  cameraAndLens: CameraAndLens;
  // v3.0 New Fields
  humanAge: HumanAge;
  adLocation: AdLocation;
  facialExpression: FacialExpression;
}