import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface FeelingOption {
  id: string;
  label: string;
  icon: string;
}


function SoulflowPlan() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'ai' | 'sleep'>('ai');
  const [selectedFeeling, setSelectedFeeling] = useState<string>('calm');
  const [sessionLength, setSessionLength] = useState<number>(15);
  const [selectedFocusArea] = useState<string>('Mental Clarity');
  const [selectedVoice] = useState<string>('Serene (Your Voice)');

  const feelingOptions: FeelingOption[] = [
    { id: 'calm', label: 'Calm', icon: 'fas fa-smile' },
    { id: 'tired', label: 'Tired', icon: 'fas fa-tired' },
    { id: 'anxious', label: 'Anxious', icon: 'fas fa-frown' },
    { id: 'unfocused', label: 'Unfocused', icon: 'fas fa-meh' },
  ];


  const handleBack = (): void => {
    navigate('/');
  };

  const handleFeelingSelect = (feelingId: string): void => {
    setSelectedFeeling(feelingId);
  };

  const handleCreatePlan = (): void => {
    console.log('Creating plan with:', {
      feeling: selectedFeeling,
      sessionLength,
      focusArea: selectedFocusArea,
      voice: selectedVoice,
      mode: activeTab,
    });
  };

  return (
    <div className="relative w-[390px] mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center pt-4 pr-6 pb-4 pl-6">
        <div className="flex items-center">
          <i 
            className="fas fa-arrow-left text-xl cursor-pointer" 
            style={{ color: 'rgba(229, 231, 235, 1)' }}
            onClick={handleBack}
          ></i>
          <h1 className="text-lg ml-4 font-medium">Soulflow Plan</h1>
        </div>
        <div className="flex items-center">
          <button className="glass-card flex justify-center items-center w-8 h-8 rounded-full">
            <i className="fas fa-info" style={{ color: 'rgba(229, 231, 235, 1)' }}></i>
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex pr-4 pl-4 border-b border-solid" style={{ paddingTop: 0, paddingBottom: 0, borderColor: 'rgba(26, 32, 44, 0.5)' }}>
        <div 
          className={`text-center flex-1 pt-3 pb-3 cursor-pointer ${activeTab === 'ai' ? 'active-tab' : ''}`}
          style={{ 
            color: activeTab === 'ai' ? 'rgba(110, 231, 183, 1)' : 'rgba(156, 163, 175, 1)',
            fontSize: '0.875rem'
          }}
          onClick={() => setActiveTab('ai')}
        >
          AI Plan
        </div>
        <div 
          className={`text-center flex-1 pt-3 pb-3 cursor-pointer ${activeTab === 'sleep' ? 'active-tab' : ''}`}
          style={{ 
            color: activeTab === 'sleep' ? 'rgba(110, 231, 183, 1)' : 'rgba(156, 163, 175, 1)',
            fontSize: '0.875rem'
          }}
          onClick={() => setActiveTab('sleep')}
        >
          Sleep Mode
        </div>
      </div>

      {/* Content */}
      <section className="pt-6 pr-6 pb-6 pl-6">
        <h2 className="text-base mb-4 font-medium">Create Your Personalized Plan</h2>
        
        {/* Feeling Selection */}
        <div className="mb-6">
          <label className="block mb-2 text-sm" style={{ color: 'rgba(156, 163, 175, 1)' }}>
            How are you feeling today?
          </label>
          <div className="overflow-x-auto flex gap-2 pb-2">
            {feelingOptions.map((feeling) => (
              <div 
                key={feeling.id}
                className={`glass-card flex items-center pt-2 pr-4 pb-2 pl-4 rounded-full cursor-pointer transition-all ${
                  selectedFeeling === feeling.id ? 'border border-solid' : ''
                }`}
                style={{ 
                  borderColor: selectedFeeling === feeling.id ? 'rgba(69, 104, 141, 1)' : 'transparent'
                }}
                onClick={() => handleFeelingSelect(feeling.id)}
              >
                <i 
                  className={`${feeling.icon} mr-2`}
                  style={{ 
                    color: selectedFeeling === feeling.id ? 'rgba(110, 231, 183, 1)' : 'rgba(156, 163, 175, 1)'
                  }}
                ></i>
                <span className="text-xs">{feeling.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Session Length */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm" style={{ color: 'rgba(156, 163, 175, 1)' }}>
              Session Length
            </label>
            <span className="text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}>
              {sessionLength} min
            </span>
          </div>
          <div className="glass-card flex relative items-center h-8 pr-2 pl-2 rounded-full" style={{ paddingTop: 0, paddingBottom: 0 }}>
            <input
              type="range"
              min="5"
              max="30"
              value={sessionLength}
              onChange={(e) => setSessionLength(Number(e.target.value))}
              className="slider-track absolute right-2 left-2 w-full opacity-0"
            />
            <div className="slider-track absolute right-2 left-2"></div>
            <div 
              className="slider-thumb absolute"
              style={{ 
                top: '50%', 
                left: `${2 + ((sessionLength - 5) / 25) * (100 - 4)}%`,
                transform: 'translateX(-50%) translateY(-50%)'
              }}
            ></div>
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>5 min</span>
            <span className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>30 min</span>
          </div>
        </div>

        {/* Focus Area */}
        <div className="mb-6">
          <label className="block mb-2 text-sm" style={{ color: 'rgba(156, 163, 175, 1)' }}>
            Focus Area
          </label>
          <div className="glass-card flex justify-between items-center pt-3 pr-3 pb-3 pl-3 rounded-[8px]">
            <span className="text-sm">{selectedFocusArea}</span>
            <i className="fas fa-chevron-down text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
          </div>
        </div>

        {/* Preferred Voice */}
        <div className="mb-8">
          <label className="block mb-2 text-sm" style={{ color: 'rgba(156, 163, 175, 1)' }}>
            Preferred Voice
          </label>
          <div className="glass-card flex justify-between items-center pt-3 pr-3 pb-3 pl-3 rounded-[8px]">
            <div className="flex items-center">
              <div 
                className="flex justify-center items-center w-6 h-6 mr-2 rounded-full"
                style={{ backgroundImage: 'linear-gradient(to right, rgba(90, 44, 135, 1), rgba(48, 157, 159, 1))' }}
              >
                <i className="fas fa-user text-xs" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
              </div>
              <span className="text-sm">{selectedVoice}</span>
            </div>
            <i className="fas fa-chevron-down text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
          </div>
        </div>

        {/* Generate Button */}
        <button 
          className="gradient-bg w-full pt-4 pr-4 pb-4 pl-4 rounded-[12px] text-sm font-medium"
          style={{ color: 'rgba(255, 255, 255, 1)' }}
          onClick={handleCreatePlan}
        >
          Generate My Soulflow Plan
        </button>
      </section>
    </div>
  );
}

export default SoulflowPlan;