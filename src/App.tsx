import React, { useState, useEffect } from 'react';
import { X, RotateCcw, Search, Shirt, Palette, History, Camera, Smile, UserSearch, Sparkles, Accessibility, UserRound, User, Undo2, Redo2, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TABS = ['Body', 'Face', 'Outfit', 'Background', 'Extras'];

const SKIN_TONES = [
  '#ffdbb4', '#edb98a', '#fd9841', '#ae5d29', '#d08b5b', '#614335', '#f8d25c'
];

const BACKGROUND_COLORS = [
  'f1f5f9', 'fee2e2', 'fef3c7', 'd1fae5', 'dbeafe', 'ede9fe', 'fae8ff', '000000', 'ffffff'
];

const HAIRSTYLES = [
  { id: 'shortFlat', label: 'Short' },
  { id: 'bob', label: 'Bob' },
  { id: 'shaggy', label: 'Shaggy' },
  { id: 'shortCurly', label: 'Curly' },
  { id: 'straight', label: 'Long' },
  { id: 'sides', label: 'Sides' },
];

const ACCESSORIES = [
  { id: 'blank', label: 'None' },
  { id: 'kurt', label: 'Glasses' },
  { id: 'prescription01', label: 'Prescription' },
  { id: 'prescription02', label: 'Round' },
  { id: 'wayfarers', label: 'Wayfarers' },
];

const HEADWEAR = [
  { id: 'blank', label: 'None' },
  { id: 'hat', label: 'Cap' },
  { id: 'winterHat01', label: 'Beanie' },
  { id: 'turban', label: 'Turban' },
  { id: 'hijab', label: 'Hijab' },
];

const FACIAL_HAIR = [
  { id: 'blank', label: 'None' },
  { id: 'beardLight', label: 'Light' },
  { id: 'beardMajestic', label: 'Majestic' },
  { id: 'beardMedium', label: 'Medium' },
  { id: 'moustacheFancy', label: 'Fancy' },
];

const EYES = [
  { id: 'default', label: 'Default' },
  { id: 'happy', label: 'Happy' },
  { id: 'side', label: 'Side' },
  { id: 'squint', label: 'Squint' },
  { id: 'wink', label: 'Wink' },
  { id: 'hearts', label: 'Hearts' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Body');
  
  const [config, setConfig] = useState({
    skin: SKIN_TONES[0],
    hairstyle: 'shaggy',
    accessory: 'blank',
    headwear: 'blank',
    facialHair: 'blank',
    eyes: 'default',
    mouth: 'default',
    clothing: 'hoodie',
    background: 'f1f5f9'
  });

  const [history, setHistory] = useState<typeof config[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const [isLoading, setIsLoading] = useState(true);

  // Update history when config changes
  const updateConfig = (newConfig: Partial<typeof config>) => {
    const updated = { ...config, ...newConfig };
    
    // Only add to history if it's actually different
    if (JSON.stringify(updated) === JSON.stringify(config)) return;

    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(updated);
    
    // Limit history size
    if (newHistory.length > 50) newHistory.shift();
    
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setConfig(updated);
  };

  const undo = () => {
    if (historyIndex > 0) {
      const prevIndex = historyIndex - 1;
      setHistoryIndex(prevIndex);
      setConfig(history[prevIndex]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const nextIndex = historyIndex + 1;
      setHistoryIndex(nextIndex);
      setConfig(history[nextIndex]);
    }
  };

  // Initialize history
  useEffect(() => {
    if (history.length === 0) {
      setHistory([config]);
      setHistoryIndex(0);
    }
  }, []);

  // Construct dynamic avatar URL using DiceBear API with Snap-like settings
  const avatarUrl = `https://api.dicebear.com/9.x/avataaars/svg?seed=snap&skinColor=${config.skin.replace('#', '')}&top=${config.headwear !== 'blank' ? config.headwear : config.hairstyle}&accessories=${config.accessory}&facialHair=${config.facialHair}&eyes=${config.eyes}&mouth=${config.mouth}&clothing=${config.clothing}&hairColor=2c1b18&backgroundColor=${config.background}`;

  useEffect(() => {
    setIsLoading(true);
  }, [avatarUrl]);

  const handleReset = () => {
    updateConfig({
      skin: SKIN_TONES[0],
      hairstyle: 'shaggy',
      accessory: 'blank',
      headwear: 'blank',
      facialHair: 'blank',
      eyes: 'default',
      mouth: 'default',
      clothing: 'hoodie',
      background: 'f1f5f9'
    });
  };

  const handleRandomize = () => {
    const randomSkin = SKIN_TONES[Math.floor(Math.random() * SKIN_TONES.length)];
    const randomHair = HAIRSTYLES[Math.floor(Math.random() * HAIRSTYLES.length)].id;
    const randomAccessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)].id;
    const randomHeadwear = HEADWEAR[Math.floor(Math.random() * HEADWEAR.length)].id;
    const randomFacialHair = FACIAL_HAIR[Math.floor(Math.random() * FACIAL_HAIR.length)].id;
    const randomEyes = EYES[Math.floor(Math.random() * EYES.length)].id;
    const randomMouth = ['default', 'smile', 'serious', 'grimace', 'twinkle', 'tongue'][Math.floor(Math.random() * 6)];
    const randomClothing = ['blazerAndShirt', 'collarAndSweater', 'graphicShirt', 'hoodie', 'overall', 'shirtVNeck'][Math.floor(Math.random() * 6)];
    const randomBackground = BACKGROUND_COLORS[Math.floor(Math.random() * BACKGROUND_COLORS.length)];

    updateConfig({
      skin: randomSkin,
      hairstyle: randomHair,
      accessory: randomAccessory,
      headwear: randomHeadwear,
      facialHair: randomFacialHair,
      eyes: randomEyes,
      mouth: randomMouth,
      clothing: randomClothing,
      background: randomBackground
    });
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(avatarUrl);
      const svgText = await response.text();
      const blob = new Blob([svgText], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `avatar-${Date.now()}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed', error);
    }
  };

  return (
    <div className="flex h-screen w-full max-w-md mx-auto flex-col overflow-hidden bg-white shadow-2xl relative border-x border-slate-100">
      {/* Header */}
      <header className="flex items-center bg-white px-4 py-3 justify-between z-20 border-b border-slate-50">
        <button 
          onClick={handleReset}
          className="text-slate-900 flex size-10 items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
          title="Reset Avatar"
        >
          <X size={24} />
        </button>
        <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1 text-center">
          Avatar Maker
        </h2>
        <div className="flex w-10 items-center justify-end">
          <button 
            onClick={handleDownload}
            className="bg-primary text-white p-2 rounded-full shadow-md hover:bg-primary/90 transition-all active:scale-95"
            title="Download Avatar"
          >
            <Download size={20} />
          </button>
        </div>
      </header>

      {/* Avatar Preview Section */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden bg-[#F3F4F6]">
        <div className="relative z-10 w-full aspect-square flex items-center justify-center">
          {/* Circular Background */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 rounded-full bg-white border-4 border-white shadow-[inset_0_2px_10px_rgba(0,0,0,0.05)] flex items-center justify-center overflow-hidden"
          >
            {/* Decorative Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
          </motion.div>

          {/* Main Avatar Display */}
          <motion.div 
            key={avatarUrl}
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="relative z-20 w-4/5 aspect-square flex items-center justify-center rounded-full bg-white border-8 border-slate-200 shadow-2xl overflow-hidden"
          >
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-50">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
            <img 
              alt="Avatar Preview" 
              className={`w-full h-full block transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
              src={avatarUrl}
              referrerPolicy="no-referrer"
              onLoad={() => {
                console.log('Avatar loaded successfully');
                setIsLoading(false);
              }}
              onError={(e) => {
                console.error('Avatar failed to load', avatarUrl);
                setIsLoading(false);
                const target = e.target as HTMLImageElement;
                target.src = 'https://api.dicebear.com/9.x/avataaars/svg?seed=error';
              }}
            />
          </motion.div>
        </div>

        {/* Preview Controls */}
        <div className="absolute bottom-10 right-6 flex flex-col gap-4 z-20">
          <button 
            onClick={undo}
            disabled={historyIndex <= 0}
            className={`bg-white p-3.5 rounded-full shadow-xl transition-all active:scale-90 border border-slate-50 ${
              historyIndex <= 0 ? 'text-slate-200 cursor-not-allowed' : 'text-slate-500 hover:bg-slate-50'
            }`}
            title="Undo"
          >
            <Undo2 size={22} />
          </button>
          <button 
            onClick={redo}
            disabled={historyIndex >= history.length - 1}
            className={`bg-white p-3.5 rounded-full shadow-xl transition-all active:scale-90 border border-slate-50 ${
              historyIndex >= history.length - 1 ? 'text-slate-200 cursor-not-allowed' : 'text-slate-500 hover:bg-slate-50'
            }`}
            title="Redo"
          >
            <Redo2 size={22} />
          </button>
          <button 
            onClick={handleRandomize}
            className="bg-white p-3.5 rounded-full shadow-xl text-primary hover:bg-slate-50 transition-all active:scale-90 border border-slate-50"
            title="Randomize"
          >
            <Sparkles size={22} />
          </button>
          <button 
            onClick={handleReset}
            className="bg-white p-3.5 rounded-full shadow-xl text-slate-500 hover:bg-slate-50 transition-all active:scale-90 border border-slate-50"
            title="Reset"
          >
            <RotateCcw size={22} />
          </button>
        </div>
      </main>

      {/* Customization Panel */}
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
        className="flex flex-col bg-white rounded-t-[40px] shadow-[0_-15px_50px_rgba(0,0,0,0.1)] border-t border-slate-100 z-30 h-[48%]"
      >
        {/* Handle */}
        <div className="flex h-8 w-full items-center justify-center">
          <div className="h-1.5 w-14 rounded-full bg-slate-100"></div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-50 px-4 gap-2 overflow-x-auto no-scrollbar">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex flex-1 flex-col items-center justify-center border-b-[3px] pb-3 pt-2 min-w-[80px] transition-all relative ${
                activeTab === tab ? 'text-primary' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <p className="text-sm font-bold">{tab}</p>
              {activeTab === tab && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary rounded-t-full"
                />
              )}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar pb-32">
          {activeTab === 'Body' && (
            <div className="space-y-8">
              {/* Skin Tone Selection */}
              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-4">Skin Tone</h3>
                <div className="flex flex-wrap gap-4">
                  {SKIN_TONES.map((color) => (
                    <button
                      key={color}
                      onClick={() => updateConfig({ skin: color })}
                      className={`size-10 rounded-full transition-all relative ${
                        config.skin === color ? 'scale-110' : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: color }}
                    >
                      {config.skin === color && (
                        <div className="absolute inset-0 rounded-full ring-2 ring-primary ring-offset-2" />
                      )}
                    </button>
                  ))}
                </div>
              </section>

              {/* Hairstyle Selection */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">Hairstyle</h3>
                  <span className="text-[10px] text-primary font-bold bg-primary/10 px-2.5 py-1 rounded-full">32 Styles</span>
                </div>
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                  {HAIRSTYLES.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => updateConfig({ hairstyle: style.id })}
                      className={`flex-shrink-0 px-4 py-2 rounded-2xl flex items-center justify-center transition-all ${
                        config.hairstyle === style.id 
                          ? 'bg-primary/5 border-2 border-primary text-primary shadow-sm' 
                          : 'bg-slate-50 border-2 border-transparent text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      <span className="text-xs font-bold">{style.label}</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Headwear Selection */}
              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-4">Headwear</h3>
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                  {HEADWEAR.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => updateConfig({ headwear: item.id })}
                      className={`flex-shrink-0 px-4 py-2 rounded-2xl flex items-center justify-center transition-all ${
                        config.headwear === item.id 
                          ? 'bg-primary/5 border-2 border-primary text-primary shadow-sm' 
                          : 'bg-slate-50 border-2 border-transparent text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      <span className="text-xs font-bold">{item.label}</span>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'Face' && (
            <div className="space-y-8">
              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-4">Accessories</h3>
                <div className="grid grid-cols-2 gap-3">
                  {ACCESSORIES.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => updateConfig({ accessory: item.id })}
                      className={`p-4 rounded-xl border text-sm font-medium transition-all ${
                        config.accessory === item.id
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-slate-100 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-4">Eyes</h3>
                <div className="grid grid-cols-3 gap-3">
                  {EYES.map((eye) => (
                    <button
                      key={eye.id}
                      onClick={() => updateConfig({ eyes: eye.id })}
                      className={`p-3 rounded-xl border text-xs font-medium transition-all ${
                        config.eyes === eye.id
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-slate-100 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {eye.label}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-4">Facial Hair</h3>
                <div className="grid grid-cols-2 gap-3">
                  {FACIAL_HAIR.map((hair) => (
                    <button
                      key={hair.id}
                      onClick={() => updateConfig({ facialHair: hair.id })}
                      className={`p-4 rounded-xl border text-sm font-medium transition-all ${
                        config.facialHair === hair.id
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-slate-100 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {hair.label}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-4">Mouth</h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'default', label: 'Default' },
                    { id: 'smile', label: 'Smile' },
                    { id: 'serious', label: 'Serious' },
                    { id: 'grimace', label: 'Grimace' },
                    { id: 'twinkle', label: 'Twinkle' },
                    { id: 'tongue', label: 'Tongue' }
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => updateConfig({ mouth: m.id })}
                      className={`p-3 rounded-xl border text-xs font-medium transition-all ${
                        config.mouth === m.id
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-slate-100 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'Outfit' && (
            <div className="space-y-8">
              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-4">Clothing</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'blazerAndShirt', label: 'Blazer' },
                    { id: 'collarAndSweater', label: 'Sweater' },
                    { id: 'graphicShirt', label: 'Graphic' },
                    { id: 'hoodie', label: 'Hoodie' },
                    { id: 'overall', label: 'Overall' },
                    { id: 'shirtVNeck', label: 'V-Neck' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => updateConfig({ clothing: item.id })}
                      className={`p-4 rounded-xl border text-sm font-medium transition-all ${
                        config.clothing === item.id
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-slate-100 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'Background' && (
            <div className="space-y-8">
              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 mb-4">Background Color</h3>
                <div className="grid grid-cols-5 gap-3">
                  {BACKGROUND_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => updateConfig({ background: color })}
                      className={`aspect-square rounded-xl transition-all relative border-2 ${
                        config.background === color ? 'border-primary scale-110 shadow-md' : 'border-transparent hover:scale-105'
                      }`}
                      style={{ backgroundColor: `#${color}` }}
                    >
                      {config.background === color && (
                        <div className="absolute -top-1 -right-1 size-4 bg-primary rounded-full flex items-center justify-center ring-2 ring-white">
                          <div className="size-1.5 bg-white rounded-full" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </section>
              
              <section className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="text-primary" size={20} />
                  <h4 className="font-bold text-slate-900">Premium Patterns</h4>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Unlock animated backgrounds and custom patterns in the next update!
                </p>
              </section>
            </div>
          )}

          {activeTab === 'Extras' && (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="size-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="text-slate-300" size={32} />
              </div>
              <h4 className="text-slate-900 font-bold mb-1">More coming soon!</h4>
              <p className="text-slate-400 text-xs px-10">We're working on adding more Snap-style accessories and backgrounds.</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Bottom Navigation Bar */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-100 px-8 pb-10 pt-4 flex items-center justify-between z-40">
        <button 
          onClick={() => setActiveTab('Face')}
          className={`${activeTab === 'Face' ? 'text-primary' : 'text-slate-300'} transition-all active:scale-90`}
          title="Face"
        >
          <Smile size={30} strokeWidth={2.5} />
        </button>
        <button 
          onClick={() => setActiveTab('Outfit')}
          className={`${activeTab === 'Outfit' ? 'text-primary' : 'text-slate-300'} transition-all active:scale-90`}
          title="Outfit"
        >
          <Shirt size={30} />
        </button>
        <button 
          onClick={() => setActiveTab('Background')}
          className={`${activeTab === 'Background' ? 'text-primary' : 'text-slate-300'} transition-all active:scale-90`}
          title="Background"
        >
          <Palette size={30} />
        </button>
        <button 
          onClick={() => setActiveTab('Body')}
          className={`${activeTab === 'Body' ? 'text-primary' : 'text-slate-300'} transition-all active:scale-90`}
          title="Body"
        >
          <User size={30} />
        </button>
        <button 
          onClick={() => setActiveTab('Extras')}
          className={`${activeTab === 'Extras' ? 'text-primary' : 'text-slate-300'} transition-all active:scale-90`}
          title="Extras"
        >
          <Sparkles size={30} />
        </button>
      </nav>
    </div>
  );
}
