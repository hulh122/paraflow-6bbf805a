import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface VoiceItem {
  id: string;
  name: string;
  type: string;
  icon: string;
}

function VoiceLab() {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingTime] = useState<string>('00:00');
  const [ambientVolume, setAmbientVolume] = useState<number>(70);
  const [musicVolume, setMusicVolume] = useState<number>(50);
  const [effectsVolume, setEffectsVolume] = useState<number>(30);
  const [selectedSoundscape, setSelectedSoundscape] = useState<string>('Forest');

  const voiceItems: VoiceItem[] = [
    { id: '1', name: 'My Voice', type: 'Personal', icon: 'fas fa-user' },
    { id: '2', name: 'Serene', type: 'Meditation Guide', icon: 'fas fa-leaf' },
    { id: '3', name: 'Lullaby', type: 'Sleep Aid', icon: 'fas fa-moon' },
  ];

  const soundscapeOptions: string[] = ['Forest', 'Ocean', 'Rain', 'City', 'Cafe'];

  const handleBack = (): void => {
    navigate('/');
  };

  const toggleRecording = (): void => {
    setIsRecording(!isRecording);
  };

  const handleSoundscapeSelect = (option: string): void => {
    setSelectedSoundscape(option);
  };

  return (
    <div className="relative w-[390px] mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4">
        <div className="flex items-center">
          <i 
            className="fas fa-chevron-left text-base cursor-pointer" 
            style={{ color: 'rgba(229, 231, 235, 1)' }}
            onClick={handleBack}
          ></i>
          <h1 className="text-xl ml-4 font-medium">VoiceLab</h1>
        </div>
        <div className="flex items-center">
          <button className="glass-card flex justify-center items-center w-8 h-8 rounded-full">
            <i className="fas fa-question-circle" style={{ color: 'rgba(229, 231, 235, 1)' }}></i>
          </button>
        </div>
      </header>

      {/* Voice Recording Section */}
      <section className="flex flex-col items-center pt-6 pr-6 pb-6 pl-6">
        <div className="glass-card flex flex-col items-center w-full pt-8 pr-6 pb-8 pl-6 rounded-[24px]">
          <span className="mb-4 text-xs leading-[1.33]" style={{ color: 'rgba(156, 163, 175, 1)' }}>
            Tap to record your voice
          </span>
          <button 
            className={`gradient-pulse flex relative justify-center items-center w-24 h-24 mb-6 rounded-full ${isRecording ? 'animate-pulse' : ''}`}
            onClick={toggleRecording}
          >
            <div className="flex justify-center items-center w-20 h-20 rounded-full" style={{ backgroundColor: 'rgba(26, 32, 44, 0.9)' }}>
              <i 
                className={`fas ${isRecording ? 'fa-stop' : 'fa-microphone'} text-2xl`}
                style={{ color: 'rgba(110, 231, 183, 1)' }}
              ></i>
            </div>
          </button>
          
          {/* Waveform */}
          <div className="waveform w-full mb-4">
            {[20, 40, 60, 80, 100, 70, 40, 20, 30, 50, 70, 90, 60, 30, 10, 20, 40, 60, 80, 100, 70].map((height, index) => (
              <div 
                key={index}
                className="waveform-bar" 
                style={{ height: `${height}%` }}
              ></div>
            ))}
          </div>
          
          <span className="text-lg font-medium" style={{ color: 'rgba(229, 231, 235, 1)' }}>
            {recordingTime}
          </span>
          <p className="text-xs text-center mt-2" style={{ color: 'rgba(156, 163, 175, 1)' }}>
            Record at least 20 seconds for optimal voice cloning
          </p>
        </div>
      </section>

      {/* Voice Bank */}
      <section className="pr-6 pl-6" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium">Voice Bank</h2>
          <button className="glass-card flex justify-center items-center pt-2 pr-4 pb-2 pl-4 rounded-[8px]">
            <i className="fas fa-plus mr-2 text-xs" style={{ color: 'rgba(110, 231, 183, 1)' }}></i>
            <span className="text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}>Add New Voice</span>
          </button>
        </div>
        
        <div className="overflow-y-auto max-h-[200px]">
          {voiceItems.map((voice) => (
            <div key={voice.id} className="glass-card flex items-center mb-4 pt-4 pr-4 pb-4 pl-4 rounded-[12px]">
              <div 
                className="flex justify-center items-center w-10 h-10 rounded-full"
                style={{ backgroundImage: 'linear-gradient(to right, rgba(90, 44, 135, 1), rgba(48, 157, 159, 1))' }}
              >
                <i className={`${voice.icon} text-base`} style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
              </div>
              <div className="flex-1 ml-4">
                <h3 className="text-sm font-medium m-0">{voice.name}</h3>
                <p className="text-xs mt-1 m-0" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                  {voice.type}
                </p>
              </div>
              <button className="flex justify-center items-center w-8 h-8 rounded-full">
                <i className="fas fa-play text-xs" style={{ color: 'rgba(110, 231, 183, 1)' }}></i>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Soundscape Mixer */}
      <section className="pt-6 pr-6 pb-6 pl-6">
        <h2 className="text-lg mb-4 font-medium">Soundscape Mixer</h2>
        <div className="glass-card pt-4 pr-4 pb-4 pl-4 rounded-[12px]">
          
          {/* Volume Controls */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}>Ambient Sounds</label>
              <span className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>{ambientVolume}%</span>
            </div>
            <input 
              type="range" 
              value={ambientVolume}
              onChange={(e) => setAmbientVolume(Number(e.target.value))}
              className="w-full h-[4px] outline-none rounded-[2px]"
              style={{ 
                backgroundImage: `linear-gradient(to right, rgba(110, 231, 183, 1) ${ambientVolume}%, rgba(42, 52, 69, 1) ${ambientVolume}%)` 
              }}
            />
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}>Background Music</label>
              <span className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>{musicVolume}%</span>
            </div>
            <input 
              type="range" 
              value={musicVolume}
              onChange={(e) => setMusicVolume(Number(e.target.value))}
              className="w-full h-[4px] outline-none rounded-[2px]"
              style={{ 
                backgroundImage: `linear-gradient(to right, rgba(110, 231, 183, 1) ${musicVolume}%, rgba(42, 52, 69, 1) ${musicVolume}%)` 
              }}
            />
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}>Special Effects</label>
              <span className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>{effectsVolume}%</span>
            </div>
            <input 
              type="range" 
              value={effectsVolume}
              onChange={(e) => setEffectsVolume(Number(e.target.value))}
              className="w-full h-[4px] outline-none rounded-[2px]"
              style={{ 
                backgroundImage: `linear-gradient(to right, rgba(110, 231, 183, 1) ${effectsVolume}%, rgba(42, 52, 69, 1) ${effectsVolume}%)` 
              }}
            />
          </div>

          {/* Soundscape Options */}
          <div className="overflow-x-auto flex gap-2 pb-2">
            {soundscapeOptions.map((option) => (
              <button 
                key={option}
                className="glass-card whitespace-nowrap pt-2 pr-3 pb-2 pl-3 rounded-[8px]"
                onClick={() => handleSoundscapeSelect(option)}
              >
                <span 
                  className="text-xs"
                  style={{ 
                    color: selectedSoundscape === option ? 'rgba(110, 231, 183, 1)' : 'rgba(229, 231, 235, 1)' 
                  }}
                >
                  {option}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Playback Controls */}
      <section className="pr-6 pl-6" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="glass-card flex flex-col items-center pt-4 pr-4 pb-4 pl-4 rounded-[12px]">
          <div className="flex justify-between items-center w-full mb-4">
            <span className="text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}>0:00</span>
            <div className="relative flex-1 h-[4px] mr-4 ml-4 rounded-[2px]" style={{ backgroundColor: 'rgba(42, 52, 69, 1)' }}>
              <div 
                className="absolute h-full rounded-[2px] top-0 left-0"
                style={{ 
                  backgroundImage: 'linear-gradient(to right, rgba(90, 44, 135, 1), rgba(48, 157, 159, 1))',
                  width: '0%' 
                }}
              ></div>
            </div>
            <span className="text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}>5:00</span>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex justify-center items-center w-10 h-10 border rounded-full" style={{ borderColor: 'rgba(110, 231, 183, 0.3)' }}>
              <i className="fas fa-step-backward text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}></i>
            </button>
            <button className="gradient-bg flex justify-center items-center w-14 h-14 rounded-full">
              <i className="fas fa-play text-xl" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
            </button>
            <button className="flex justify-center items-center w-10 h-10 border rounded-full" style={{ borderColor: 'rgba(110, 231, 183, 0.3)' }}>
              <i className="fas fa-step-forward text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}></i>
            </button>
          </div>

          <div className="flex items-center w-full mt-4">
            <i className="fas fa-volume-down text-sm" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
            <input 
              type="range" 
              value="70"
              className="flex-1 h-[4px] mr-2 ml-2 outline-none rounded-[2px]"
              style={{ 
                backgroundImage: 'linear-gradient(to right, rgba(110, 231, 183, 1) 70%, rgba(42, 52, 69, 1) 30%)' 
              }}
            />
            <i className="fas fa-volume-up text-sm" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
          </div>
        </div>
      </section>

      {/* Action Buttons */}
      <section className="flex gap-4 pt-6 pr-6 pb-6 pl-6">
        <button 
          className="flex flex-1 justify-center items-center pt-4 pr-4 pb-4 pl-4 border rounded-[12px]"
          style={{ borderColor: 'rgba(69, 104, 141, 1)' }}
        >
          <i className="fas fa-save mr-2" style={{ color: 'rgba(69, 104, 141, 1)' }}></i>
          <span className="text-sm" style={{ color: 'rgba(69, 104, 141, 1)' }}>Save</span>
        </button>
        <button className="gradient-bg flex flex-1 justify-center items-center pt-4 pr-4 pb-4 pl-4 rounded-[12px]">
          <i className="fas fa-check mr-2" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
          <span className="text-sm" style={{ color: 'rgba(255, 255, 255, 1)' }}>Apply</span>
        </button>
      </section>
    </div>
  );
}

export default VoiceLab;