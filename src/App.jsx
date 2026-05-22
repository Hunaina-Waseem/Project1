import React, { useState, useRef, useEffect } from 'react';

export default function App() {
  // --- INTERACTIVE STATES ---
  const [selectedVibe, setSelectedVibe] = useState('all');
  const [drinkBase, setDrinkBase] = useState('Matcha Latte');
  const [drinkSyrup, setDrinkSyrup] = useState('Vanilla');
  const [drinkTopping, setDrinkTopping] = useState('Whipped Cream ✨');
  const [isOrdered, setIsOrdered] = useState(false);
  
  // ☀️ / 🌙 COTTAGECORE VIBE THEME STATE
  const [isDarkMode, setIsDarkMode] = useState(false);

  // --- LIVE CALMING AUDIO STATES ---
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3); // Soft background level
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioRef = useRef(null);

  // 🎵 UPDATED PLAYLIST: Pure, ultra-light, slow cozy serene humming & minimalist vibes
  const nasheedPlaylist = [
    { 
      title: "Soft Cozy Serene Hum", 
      artist: "Dreamy Velvet Air", 
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" 
    },
    { 
      title: "Whispering Rain & Slow Chords", 
      artist: "Cottagecore Solitude", 
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    },
    { 
      title: "Pure Deep Focus Atmosphere", 
      artist: "Ethereal Safe Haven", 
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    { 
      title: "Midnight Safe Nook Melodies", 
      artist: "Slow Warm Blanket", 
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3" 
    }
  ];

  // Sync player when track is switched
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("Playback track cycle delay:", err));
      }
    }
  }, [currentTrackIndex]);

  // Audio Handler Controls
  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.log("Audio stream initialization blocked:", err);
          alert("Click anywhere inside the website page first, then tap play! (Browser standard safety block) 🌸");
        });
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) audioRef.current.volume = newVolume;
  };

  const changeTrack = (index) => {
    setCurrentTrackIndex(index);
  };

  // --- DATA SETS ---
  const books = [
    { id: 1, title: "Before the Coffee Gets Cold", author: "Toshikazu Kawaguchi", vibe: "cozy", cover: "🌸", tags: ["Time Travel", "Emotional"] },
    { id: 2, title: "The House in the Cerulean Sea", author: "TJ Klune", vibe: "comforting", cover: "🏡", tags: ["Found Family", "Pure Joy"] },
    { id: 3, title: "A Court of Thorns and Roses", author: "Sarah J. Maas", vibe: "romantic", cover: "🌹", tags: ["Fantasy", "Enemies to Lovers"] },
    { id: 4, title: "Legends & Lattes", author: "Travis Baldree", vibe: "cozy", cover: "☕", tags: ["Low Stakes", "Orcs & Coffee"] },
    { id: 5, title: "Book Lovers", author: "Emily Henry", vibe: "romantic", cover: "💖", tags: ["Small Town", "Witty"] },
    { id: 6, title: "The Secret Garden", author: "Frances Hodgson Burnett", vibe: "comforting", cover: "🌿", tags: ["Classic", "Nature healing"] },
  ];

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    setIsOrdered(true);
    setTimeout(() => setIsOrdered(false), 4000);
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 selection:bg-[#FCD7D9] ${
      isDarkMode 
        ? 'bg-[#1E1716] text-[#EADBD3]' 
        : 'bg-[#FFFBF7] text-[#4F3E3B]'
    }`}>
      
      {/* HTML5 Native Audio context layer */}
      <audio ref={audioRef} src={nasheedPlaylist[currentTrackIndex].url} loop />

      {/* Ribbon Banner */}
      <div className={`text-xs font-medium py-2 px-4 text-center tracking-wide border-b transition-colors ${
        isDarkMode 
          ? 'bg-[#2B201F] text-[#D48C86] border-[#3D2F2C]' 
          : 'bg-[#F9EBE6] text-[#A26964] border-[#F5DFD8]'
      }`}>
        ✨ Free glittery bookmark with every strawberry latte ordered today! ✨
      </div>

      {/* Navigation Bar Layout */}
      <nav className={`border-b backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex justify-between items-center transition-colors ${
        isDarkMode ? 'border-[#3D2F2C] bg-[#1E1716]/80' : 'border-[#F6EBE4] bg-white/70'
      }`}>
        <div className="flex items-center gap-2 font-serif text-2xl font-bold text-[#D48C86]">
          <span className="text-3xl">🫖</span> Tales & Teacups
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-8 font-medium text-sm tracking-wide">
            <a href="#vibe-bookshelf" className="hover:text-[#D48C86] transition-colors">Curated Books</a>
            <a href="#drink-builder" className="hover:text-[#D48C86] transition-colors">Drink Lab</a>
            <a href="#cafe-nook" className="hover:text-[#D48C86] transition-colors">Our Nooks</a>
          </div>

          {/* ☀️ / 🌙 THEME TOGGLE ELEMENT */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2.5 rounded-full transition-all border transform hover:scale-110 active:scale-95 ${
              isDarkMode 
                ? 'bg-[#3D2F2C] border-[#523F3C] text-yellow-400' 
                : 'bg-[#FAF2EE] border-[#EADBD3] text-indigo-950'
            }`}
            title={isDarkMode ? "Switch to Sunny Morning" : "Switch to Cozy Midnight"}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          <button className="bg-[#D48C86] hover:bg-[#C27A74] text-white text-sm font-medium px-5 py-2 rounded-full shadow-lg shadow-[#D48C86]/20 transition-all">
            Reserve a Couch
          </button>
        </div>
      </nav>

      {/* Main Landing Block Section */}
      <header className="max-w-6xl mx-auto px-6 py-12 md:py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase ${
            isDarkMode ? 'bg-[#293629] text-[#76A876]' : 'bg-[#E6EFE6] text-[#557A55]'
          }`}>
            <span>🍵</span> Freshly Brewed & Perfectly Bound
          </div>
          <h1 className={`font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight ${
            isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'
          }`}>
            Your ultimate soft-girl <span className="text-[#D48C86] italic font-normal">reading paradise.</span>
          </h1>
          <p className={`${isDarkMode ? 'text-[#BCAAA4]' : 'text-[#756360]'} text-lg leading-relaxed`}>
            Unwind in a wonderland filled with fragrant flower arrangements, plush velvet cushions, fairy lights, and endless stacks of romance and cozy fantasy books.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#vibe-bookshelf" className="bg-[#D48C86] text-white px-7 py-3.5 rounded-2xl text-sm font-medium hover:bg-[#C27A74] shadow-xl shadow-[#D48C86]/10 transition-all">
              Find Your Reading Vibe
            </a>
            <a href="#drink-builder" className={`border-2 px-7 py-3.5 rounded-2xl text-sm font-medium transition-all ${
              isDarkMode ? 'bg-[#2B211F] border-[#3D2F2C] text-[#EADBD3] hover:bg-[#3D2F2C]' : 'bg-white border-[#EADBD3] text-[#756360] hover:bg-[#FFFBF7]'
            }`}>
              Mix a Custom Drink
            </a>
          </div>
        </div>
        
        {/* Jukebox Console Module Panel */}
        <div className="relative flex justify-center">
          <div className={`absolute inset-0 rounded-[2rem] rotate-3 scale-95 -z-10 border transition-colors ${
            isDarkMode ? 'bg-[#251E1D] border-[#362A29]' : 'bg-[#FCEEEA] border-[#F3DFD9]'
          }`}></div>
          <div className={`border rounded-[2rem] p-6 shadow-xl max-w-sm w-full text-center space-y-4 transition-colors ${
            isDarkMode ? 'bg-[#2B211F] border-[#3D2F2C] shadow-black/20' : 'bg-white border-[#F0DFD7] shadow-[#A26964]/5'
          }`}>
            <div className="relative inline-block">
              <span className="text-7xl">🎀</span>
              {isPlaying && <span className="absolute -top-2 -right-2 text-2xl animate-bounce">🎶</span>}
            </div>
            
            <div className="space-y-1">
              <h3 className={`font-serif text-xl font-bold ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>Cafe Background Audio</h3>
              <p className={`text-xs italic ${isDarkMode ? 'text-[#BCAAA4]' : 'text-[#9C8783]'}`}>"Calm acoustic arrangements for focusing."</p>
            </div>

            {/* Living Jukebox Console Track Controls */}
            <div className={`rounded-2xl p-4 text-left border transition-colors ${
              isDarkMode ? 'bg-[#231A19] border-[#3A2D2B]' : 'bg-[#FAF2EE] border-[#F4E3DC]'
            }`}>
              <div className="flex justify-between font-bold text-[10px] uppercase tracking-wider text-[#D48C86]">
                <span>Now Streaming Lightly ✨</span>
                {isPlaying && <span className="animate-ping">●</span>}
              </div>
              
              <div className="my-2">
                <p className={`font-bold text-sm line-clamp-1 ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>{nasheedPlaylist[currentTrackIndex].title}</p>
                <p className="text-xs text-[#D48C86]">{nasheedPlaylist[currentTrackIndex].artist}</p>
              </div>

              {/* Master Audio Slider Mechanics */}
              <div className={`pt-3 flex items-center justify-between gap-3 border-t ${isDarkMode ? 'border-[#3A2D2B]' : 'border-[#F0DFD7]'}`}>
                <button 
                  onClick={togglePlayPause}
                  className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all uppercase ${
                    isPlaying ? 'bg-[#D48C86] text-white' : 'bg-transparent border border-[#D48C86] text-[#D48C86] hover:bg-[#D48C86]/10'
                  }`}
                >
                  {isPlaying ? '⏸ Pause' : '▶ Play'}
                </button>

                <div className="flex items-center gap-1 flex-1">
                  <span className="text-xs">🔈</span>
                  <input 
                    type="range" min="0" max="1" step="0.05" value={volume} onChange={handleVolumeChange}
                    className="w-full accent-[#D48C86] h-1 rounded-lg cursor-pointer bg-neutral-400"
                  />
                  <span className="text-xs">🔊</span>
                </div>
              </div>

              {/* Individual Custom Tracks */}
              <div className={`pt-3 mt-2 border-t space-y-1 ${isDarkMode ? 'border-[#3A2D2B]' : 'border-[#F0DFD7]'}`}>
                {nasheedPlaylist.map((track, idx) => (
                  <button
                    key={idx}
                    onClick={() => changeTrack(idx)}
                    className={`w-full text-left text-xs py-1.5 px-2 rounded-md transition-all truncate block ${
                      currentTrackIndex === idx 
                        ? 'bg-[#D48C86] text-white font-bold shadow-sm' 
                        : isDarkMode ? 'text-[#BCAAA4] hover:bg-[#2B211F]' : 'text-[#756360] hover:bg-white/60'
                    }`}
                  >
                    {idx + 1}. {track.title}
                  </button>
                ))}
              </div>

            </div>
          </div>
        </div>
      </header>

      {/* Curated Soft Bookshelf Area Component */}
      <section id="vibe-bookshelf" className={`border-y transition-colors py-20 ${
        isDarkMode ? 'bg-[#231A19] border-[#322524]' : 'bg-[#FAF5F0] border-[#F2E4DB]'
      }`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-10">
            <h2 className={`font-serif text-3xl md:text-4xl font-bold ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>What are you in the mood for?</h2>
            <p className={isDarkMode ? 'text-[#BCAAA4]' : 'text-[#756360]'}>Filter our library by your current emotional aesthetic.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              { id: 'all', label: 'All Books ✨' },
              { id: 'cozy', label: 'Cozy & Low Stakes ☕' },
              { id: 'comforting', label: 'Pure Comfort & Healing 🏡' },
              { id: 'romantic', label: 'Romantic & Melodramatic 💖' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedVibe(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300 ${
                  selectedVibe === tab.id 
                    ? 'bg-[#D48C86] text-white border-transparent scale-105 shadow-md font-bold' 
                    : isDarkMode ? 'bg-[#2B211F] border-[#3D2F2C] text-[#BCAAA4]' : 'bg-white border-[#EADBD3] text-[#756360]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Book Cards Loop Output Rendering Engine */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {books
              .filter(book => selectedVibe === 'all' || book.vibe === selectedVibe)
              .map((book) => (
                <div key={book.id} className={`border rounded-3xl p-6 hover:shadow-xl transition-all group duration-300 flex gap-5 items-center ${
                  isDarkMode ? 'bg-[#2B211F] border-[#3D2F2C] hover:shadow-black/30' : 'bg-white border-[#EFE4DC] hover:shadow-[#A26964]/10'
                }`}>
                  <div className={`h-28 w-20 rounded-2xl flex items-center justify-center text-4xl shadow-inner group-hover:scale-105 transition-transform shrink-0 ${
                    isDarkMode ? 'bg-[#231A19]' : 'bg-[#FCF6F2]'
                  }`}>
                    {book.cover}
                  </div>
                  <div className="space-y-1">
                    <span className="bg-[#FFF0F1] text-[#C9636A] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
                      {book.vibe}
                    </span>
                    <h4 className={`font-serif font-bold text-base line-clamp-1 pt-1 ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>{book.title}</h4>
                    <p className={`text-xs ${isDarkMode ? 'text-[#BCAAA4]' : 'text-[#9C8783]'}`}>by {book.author}</p>
                    <div className="flex gap-2 pt-2">
                      {book.tags.map((t, i) => (
                        <span key={i} className="text-[10px] text-[#D48C86] font-medium">#{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Drink Customizer Laboratory Container */}
      <section id="drink-builder" className="py-20 max-w-5xl mx-auto px-6">
        <div className={`grid md:grid-cols-2 gap-12 items-center border rounded-[2.5rem] p-8 md:p-12 shadow-xl ${
          isDarkMode ? 'bg-[#2B211F] border-[#3D2F2C] shadow-black/20' : 'bg-white border-[#EFE4DC] shadow-[#A26964]/5'
        }`}>
          
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D48C86] block mb-1">Interactive Station</span>
              <h2 className={`font-serif text-3xl font-bold ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>Mix Your Dream Brew</h2>
              <p className={`text-sm mt-1 ${isDarkMode ? 'text-[#BCAAA4]' : 'text-[#756360]'}`}>Design your customized reading beverage.</p>
            </div>

            <form onSubmit={handleOrderSubmit} className="space-y-4">
              {/* Drink Base Form Section */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-[#D48C86]">1. Select Drink Base</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Matcha Latte', 'Strawberry Milk', 'Rose Espresso'].map(b => (
                    <button type="button" key={b} onClick={() => setDrinkBase(b)} className={`py-2 px-3 text-xs rounded-xl border font-medium transition-all ${
                      drinkBase === b ? 'bg-[#D48C86] text-white border-transparent' : isDarkMode ? 'bg-[#231A19] border-[#3D2F2C] text-[#BCAAA4]' : 'bg-white border-[#EADBD3] text-[#756360]'
                    }`}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sweetener Syrup Options */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-[#D48C86]">2. Sweetener Syrup</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Vanilla Bean', 'Lavender Honey', 'White Chocolate'].map(s => (
                    <button type="button" key={s} onClick={() => setDrinkSyrup(s)} className={`py-2 px-3 text-xs rounded-xl border font-medium transition-all ${
                      drinkSyrup === s ? 'bg-[#D48C86] text-white border-transparent' : isDarkMode ? 'bg-[#231A19] border-[#3D2F2C] text-[#BCAAA4]' : 'bg-white border-[#EADBD3] text-[#756360]'
                    }`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Magical Custom Toppings */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-[#D48C86]">3. Magical Topping</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Whipped Cream ✨', 'Rose Petals 🌹', 'Cookie Crumbs 🍪'].map(t => (
                    <button type="button" key={t} onClick={() => setDrinkTopping(t)} className={`py-2 px-3 text-xs rounded-xl border font-medium transition-all ${
                      drinkTopping === t ? 'bg-[#D48C86] text-white border-transparent' : isDarkMode ? 'bg-[#231A19] border-[#3D2F2C] text-[#BCAAA4]' : 'bg-white border-[#EADBD3] text-[#756360]'
                    }`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="w-full bg-[#D48C86] hover:bg-[#C27A74] text-white text-sm font-semibold py-3 rounded-2xl shadow-lg transition-colors mt-4">
                Send Order to My Barista Table
              </button>
            </form>
          </div>

          {/* Realtime Order Receipt Ticket Monitor Layout */}
          <div className={`rounded-[2rem] p-6 border flex flex-col justify-between h-80 text-center relative overflow-hidden transition-colors ${
            isDarkMode ? 'bg-[#231A19] border-[#3A2D2B]' : 'bg-[#FAF5F0] border-[#F2E4DB]'
          }`}>
            <div className="space-y-1 pt-4">
              <span className="text-[10px] font-bold tracking-widest text-white uppercase bg-[#D48C86] px-3 py-1 rounded-full">
                Live Drink Ticket
              </span>
              <h3 className={`font-serif text-xl font-bold pt-4 ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>The Custom Masterpiece</h3>
            </div>

            <div className="my-auto space-y-1">
              <div className={`text-sm font-bold ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>🍵 Base: <span className="font-normal italic text-[#D48C86]">{drinkBase}</span></div>
              <div className={`text-sm font-bold ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>🍯 Sweetener: <span className="font-normal italic text-[#D48C86]">{drinkSyrup}</span></div>
              <div className={`text-sm font-bold ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>🌸 Topping: <span className="font-normal italic text-[#D48C86]">{drinkTopping}</span></div>
            </div>

            <div className={`text-xs border-t pt-4 font-mono ${isDarkMode ? 'border-[#3D2F2C] text-[#BCAAA4]' : 'border-[#EADBD3] text-[#9C8783]'}`}>
              Ready to read alongside your paperbacks.
            </div>

            {isOrdered && (
              <div className="absolute inset-0 bg-[#E6EFE6] text-[#4A6B4A] flex flex-col items-center justify-center p-6 animate-fade-in transition-all">
                <span className="text-4xl animate-bounce">✨💖</span>
                <p className="font-serif font-bold text-lg text-[#314D31] mt-2">Sent to the Barista!</p>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Customer Testimonials Grid */}
      <section id="cafe-nook" className="max-w-6xl mx-auto px-6 py-12 text-center">
        <h2 className={`font-serif text-2xl font-bold mb-8 ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>What Sweet Hearts Are Saying</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Chloe, Vintage Fiction Lover", text: "The absolute fluffiest pillows and cutest cups! I finished a whole fantasy book in 4 hours here while sipping rose tea." },
            { name: "Aria, Manga Artist", text: "I am obsessed with the interactive menu maker. The lavender matcha is heavenly. Truly my ultimate cozy safe space." },
            { name: "Lily, Rom-Com Collector", text: "Perfect lighting for reading, aesthetic pink decor corners, and the staff are incredibly sweetheart angels." }
          ].map((item, idx) => (
            <div key={idx} className={`border rounded-2xl p-6 text-left space-y-3 ${
              isDarkMode ? 'bg-[#2B211F] border-[#3D2F2C]' : 'bg-white border-[#EFE4DC]'
            }`}>
              <div className="text-[#D48C86]">⭐⭐⭐⭐⭐</div>
              <p className={`text-sm italic ${isDarkMode ? 'text-[#BCAAA4]' : 'text-[#756360]'}`}>"{item.text}"</p>
              <p className={`text-xs font-bold ${isDarkMode ? 'text-[#FAF5F2]' : 'text-[#3D2F2C]'}`}>— {item.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Block Notes */}
      <footer className={`border-t py-10 text-center text-xs space-y-2 transition-colors ${
        isDarkMode ? 'bg-[#231A19] border-[#3D2F2C] text-[#BCAAA4]' : 'bg-white border-[#F2E4DB] text-[#9C8783]'
      }`}>
        <p>🎀 Designed for clean sheets, hot drinks, and giant novels. 🎀</p>
        <p>© 2026 Tales & Teacups Co. Keep turning pages!</p>
      </footer>
    </div>
  );
}