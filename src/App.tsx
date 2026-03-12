import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Loader2, Image as ImageIcon, Key, Upload, ArrowRight, Download, Settings2, ChevronDown, ChevronUp } from 'lucide-react';

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

type TracksuitColor = 'black' | 'navy' | 'red' | 'green';
type HairStyle = 'standard' | 'longer' | 'messy';
type Lighting = 'auto' | 'golden' | 'neon' | 'overcast' | 'harsh';
type Weather = 'auto' | 'snow' | 'rain' | 'fog' | 'clear';
type CokeType = 'bottle-05' | 'bottle-1' | 'bottle-2' | 'can';
type KeyType = 'toyota' | 'motorcycle' | 'modern-fob';
type ExtraItem = 'none' | 'sunglasses' | 'headphones' | 'watch';
type Emotion = 'laughter' | 'surprise' | 'thoughtful' | 'strict';

export default function App() {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [templateImage, setTemplateImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'portrait' | 'pov'>('portrait');
  const [showSettings, setShowSettings] = useState(false);

  // Customization State
  const [tracksuitColor, setTracksuitColor] = useState<TracksuitColor>('black');
  const [hairStyle, setHairStyle] = useState<HairStyle>('standard');
  const [lighting, setLighting] = useState<Lighting>('auto');
  const [weather, setWeather] = useState<Weather>('auto');
  const [cokeType, setCokeType] = useState<CokeType>('bottle-05');
  const [keyType, setKeyType] = useState<KeyType>('toyota');
  const [extraItem, setExtraItem] = useState<ExtraItem>('none');
  const [emotion, setEmotion] = useState<Emotion>('laughter');

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const has = await window.aistudio.hasSelectedApiKey();
        setHasKey(has);
      } else {
        setHasKey(true);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTemplateImage(reader.result as string);
        setGeneratedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const getDynamicPrompt = () => {
    const colorMap = {
      black: "black",
      navy: "navy blue",
      red: "deep red",
      green: "dark green"
    };

    const hairMap = {
      standard: "short, coarse, straight black hair with bangs falling naturally on his forehead",
      longer: "slightly longer, coarse black hair that reaches his ears, with thick bangs",
      messy: "short black hair with messy, uneven bangs styled in a wind-swept look"
    };

    const lightMap = {
      auto: "the lighting from the attached image",
      golden: "warm golden hour sunlight with long shadows and a soft orange glow",
      neon: "vibrant neon city lights with high contrast and colorful reflections (cyan, magenta, and blue)",
      overcast: "soft, diffused overcast lighting with a moody and desaturated atmosphere",
      harsh: "harsh midday sun with high contrast and sharp, dark shadows"
    };

    const weatherMap = {
      auto: "",
      snow: "Add a light snowfall with small snowflakes visible in the air and a cold, wintry feel.",
      rain: "Add heavy rain with visible raindrops and wet surfaces with reflections.",
      fog: "Add a thick, mysterious foggy morning atmosphere with low visibility.",
      clear: "Ensure a clear blue sky and crisp, sharp visibility."
    };

    const cokeMap = {
      'bottle-05': "a classic 500ml plastic bottle of Coca-Cola with a red label",
      'bottle-1': "a large 1-liter plastic bottle of Coca-Cola with a red label",
      'bottle-2': "a massive 2-liter plastic bottle of Coca-Cola with a red label",
      'can': "a classic 330ml red aluminum can of Coca-Cola"
    };

    const keyMap = {
      'toyota': "an old Toyota car key on a worn leather keychain",
      'motorcycle': "a rugged motorcycle key with a rubberized grip and a small helmet keychain",
      'modern-fob': "a modern car key fob with a silver logo and a minimalist ring"
    };

    const extraMap = {
      'none': "",
      'sunglasses': "He is wearing dark, classic aviator sunglasses.",
      'headphones': "He has large, over-ear noise-canceling headphones around his neck.",
      'watch': "He is wearing a chunky, silver digital watch on his wrist."
    };

    const emotionMap = {
      laughter: "a wide, open-mouth smile that reveals a full row of top teeth and gums, giving him a characteristic 'cringe' but endearing and authentically happy look. His eyes are narrowed and wrinkled at the corners.",
      surprise: "wide-open eyes with raised eyebrows, creating slight wrinkles on his forehead. His mouth is slightly agape in a rounded shape, showing genuine shock or amazement.",
      thoughtful: "a calm, focused expression with slightly squinted eyes as if looking into the distance. His lips are pressed together, reflecting deep thought or contemplation.",
      strict: "a serious and stern expression with a firm jawline and a direct, intense gaze. His eyebrows are slightly lowered, and his mouth is set in a straight, determined line, showing authority and focus."
    };

    const clothingDesc = `a ${colorMap[tracksuitColor]} Adidas tracksuit jacket with three white stripes and a white logo`;
    const hairDesc = hairMap[hairStyle];
    const lightingDesc = lightMap[lighting];
    const weatherDesc = weatherMap[weather];
    const cokeDesc = cokeMap[cokeType];
    const keyDesc = keyMap[keyType];
    const extraDesc = extraMap[extraItem];
    const emotionDesc = emotionMap[emotion];

    if (mode === 'portrait') {
      return `Recreate the exact scene and pose of the attached image, but use ${lightingDesc}. ${weatherDesc} Replace the main person with this specific character: a Yakut man identical to image_44.png. His face is the precise anchor, featuring a distinct, rounded facial structure with very prominent, wide-set high cheekbones and a strong jawline. His eyes are warm, dark monolid. He has ${emotionDesc}. He has ${hairDesc}. ${extraDesc} The skin has a weathered texture with warm undertones and slight redness on the cheekbones from the cold. Preserve every unique facial detail, including subtle skin pores and the specific way his eyes wrinkle when he smiles. The man has a sturdy, stocky, and robust build typical of a person living in a cold northern climate. He has broad shoulders and a solid torso, but he is not overly muscular or shredded. He has a slightly 'boxy' silhouette, which is emphasized by his slightly loose-fitting ${clothingDesc}. His posture is confident and upright, often with his chest slightly out. He has strong, thick hands and a short neck, contributing to his 'lion-like' and powerful yet approachable appearance. He is wearing his signature dark brown leather ushanka hat with fur flaps down. Photorealistic quality, 8k, highly detailed.`;
    } else {
      return `Recreate the exact scene and background of the attached image, but use ${lightingDesc}. ${weatherDesc} Transform it into a first-person POV (point of view) photo, like an Instagram story taken by the character. DO NOT show any faces. Instead, subtly integrate the photographer's signature items into the frame to imply his presence. Naturally place 2 or 3 of the following items into the scene: a dark brown leather ushanka hat with fur flaps, a ${clothingDesc}, ${cokeDesc}, ${keyDesc}, a local market receipt, or a smartphone on a tripod. If the scene allows, incorporate a warm old desk lamp or a blurred night view of Soviet high-rises on Lenin Avenue in Yakutsk in the background. Photorealistic quality, 8k, highly detailed.`;
    }
  };

  const handleGenerate = async () => {
    if (!templateImage) return;
    setIsGenerating(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

      const base64Data = templateImage.split(',')[1];
      const mimeType = templateImage.split(';')[0].split(':')[1];

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType
              }
            },
            { text: getDynamicPrompt() }
          ]
        }
      });

      let imageUrl = null;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          break;
        }
      }

      if (imageUrl) {
        setGeneratedImage(imageUrl);
      } else {
        setError("Изображение не сгенерировано. Пожалуйста, попробуйте еще раз.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Произошла ошибка во время генерации.");
      if (err.message?.includes("Requested entity was not found")) {
        setHasKey(false);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `mambet_${mode}_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (hasKey === null) {
    return <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400">Загрузка...</div>;
  }

  if (!hasKey) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center shadow-2xl">
          <Key className="w-12 h-12 text-zinc-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-zinc-100 mb-2">Требуется API Ключ</h2>
          <p className="text-zinc-400 mb-6 text-sm">
            Для генерации изображений необходимо предоставить собственный API ключ Google Cloud с включенным биллингом.
          </p>
          <button
            onClick={handleSelectKey}
            className="w-full bg-white text-black font-medium py-3 px-4 rounded-xl hover:bg-zinc-200 transition-colors"
          >
            Выбрать API Ключ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-zinc-800 flex flex-col">
      <header className="pt-8 pb-4 flex flex-col items-center justify-center gap-6">
        <h1 className="font-black text-4xl tracking-[0.2em] uppercase text-white">МАМБЕТ</h1>
        
        {/* Mode Selector */}
        <div className="flex bg-zinc-900 p-1 rounded-full border border-zinc-800">
          <button
            onClick={() => setMode('portrait')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              mode === 'portrait' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            В кадре
          </button>
          <button
            onClick={() => setMode('pov')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              mode === 'pov' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            От первого лица
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 pb-12 flex flex-col items-center">
        
        {/* Settings Toggle */}
        <div className="w-full max-w-3xl mb-8">
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-2 text-zinc-400 hover:text-zinc-200 transition-colors text-sm font-medium mb-4"
          >
            <Settings2 className="w-4 h-4" />
            Настройки персонажа и сцены
            {showSettings ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showSettings && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Эмоция</label>
                <select 
                  value={emotion} 
                  onChange={(e) => setEmotion(e.target.value as Emotion)}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-[11px] focus:outline-none focus:border-zinc-600 transition-colors"
                >
                  <option value="laughter">Смех</option>
                  <option value="surprise">Удивление</option>
                  <option value="thoughtful">Задумчивость</option>
                  <option value="strict">Строгость</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Костюм</label>
                <select 
                  value={tracksuitColor} 
                  onChange={(e) => setTracksuitColor(e.target.value as TracksuitColor)}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-[11px] focus:outline-none focus:border-zinc-600 transition-colors"
                >
                  <option value="black">Черный</option>
                  <option value="navy">Синий</option>
                  <option value="red">Красный</option>
                  <option value="green">Зеленый</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Прическа</label>
                <select 
                  value={hairStyle} 
                  onChange={(e) => setHairStyle(e.target.value as HairStyle)}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-[11px] focus:outline-none focus:border-zinc-600 transition-colors"
                >
                  <option value="standard">Стандарт</option>
                  <option value="longer">Длиннее</option>
                  <option value="messy">Небрежно</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Кола</label>
                <select 
                  value={cokeType} 
                  onChange={(e) => setCokeType(e.target.value as CokeType)}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-[11px] focus:outline-none focus:border-zinc-600 transition-colors"
                >
                  <option value="bottle-05">0.5л</option>
                  <option value="bottle-1">1л</option>
                  <option value="bottle-2">2л</option>
                  <option value="can">Баночка</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Ключи</label>
                <select 
                  value={keyType} 
                  onChange={(e) => setKeyType(e.target.value as KeyType)}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-[11px] focus:outline-none focus:border-zinc-600 transition-colors"
                >
                  <option value="toyota">Toyota</option>
                  <option value="motorcycle">Мото</option>
                  <option value="modern-fob">Брелок</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Аксессуар</label>
                <select 
                  value={extraItem} 
                  onChange={(e) => setExtraItem(e.target.value as ExtraItem)}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-[11px] focus:outline-none focus:border-zinc-600 transition-colors"
                >
                  <option value="none">Нет</option>
                  <option value="sunglasses">Очки</option>
                  <option value="headphones">Наушники</option>
                  <option value="watch">Часы</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Свет</label>
                <select 
                  value={lighting} 
                  onChange={(e) => setLighting(e.target.value as Lighting)}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-[11px] focus:outline-none focus:border-zinc-600 transition-colors"
                >
                  <option value="auto">Авто</option>
                  <option value="golden">Золото</option>
                  <option value="neon">Неон</option>
                  <option value="overcast">Пасмурно</option>
                  <option value="harsh">Солнце</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Погода</label>
                <select 
                  value={weather} 
                  onChange={(e) => setWeather(e.target.value as Weather)}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-[11px] focus:outline-none focus:border-zinc-600 transition-colors"
                >
                  <option value="auto">Авто</option>
                  <option value="snow">Снег</option>
                  <option value="rain">Дождь</option>
                  <option value="fog">Туман</option>
                  <option value="clear">Ясно</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="w-full flex flex-col md:flex-row gap-8 items-center justify-center">
          
          {/* Left: Upload Template */}
          <div className="w-full max-w-sm flex flex-col gap-4">
            <div className="aspect-square w-full bg-zinc-900 border-2 border-dashed border-zinc-800 rounded-3xl overflow-hidden flex items-center justify-center relative group hover:border-zinc-600 transition-colors">
              {templateImage ? (
                <>
                  <img src={templateImage} alt="Шаблон" className="w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-zinc-950/80 px-4 py-2 rounded-full text-sm font-medium">Изменить фото</span>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center gap-3 text-zinc-500">
                  <Upload className="w-10 h-10" />
                  <span className="text-sm font-medium text-center px-4">
                    {mode === 'portrait' ? 'Загрузить фото с человеком' : 'Загрузить фон / пейзаж / предмет'}
                  </span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>

          {/* Middle: Action */}
          <div className="flex justify-center py-4 md:py-0">
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !templateImage}
              className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <ArrowRight className="w-6 h-6" />}
            </button>
          </div>

          {/* Right: Result */}
          <div className="w-full max-w-sm flex flex-col gap-4">
            <div className="aspect-square w-full bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden flex items-center justify-center relative shadow-2xl group">
              {isGenerating && (
                <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center z-10">
                  <Loader2 className="w-8 h-8 text-white animate-spin" />
                </div>
              )}
              {generatedImage ? (
                <>
                  <img src={generatedImage} alt="Результат" className="w-full h-full object-contain" />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <button
                      onClick={handleDownload}
                      className="bg-zinc-950/80 hover:bg-zinc-900 text-white p-3 rounded-full backdrop-blur-md transition-colors shadow-lg"
                      title="Скачать изображение"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center gap-3 text-zinc-700">
                  <ImageIcon className="w-10 h-10" />
                  <span className="text-sm font-medium">Результат</span>
                </div>
              )}
            </div>
          </div>

        </div>

        {error && (
          <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm max-w-lg text-center">
            {error}
          </div>
        )}
      </main>
    </div>
  );
}
