import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface QuickAccessItem {
  icon: string;
  title: string;
  subtitle: string;
  key: string;
}

interface RecommendedItem {
  type: 'meditation' | 'article' | 'product';
  icon: string;
  title: string;
  subtitle: string;
  price?: string;
  image?: string;
  description?: string;
}

function Home() {
  const navigate = useNavigate();
  const [energyLevel, setEnergyLevel] = useState<number>(65);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('EN');

  const quickAccessItems: QuickAccessItem[] = [
    { icon: 'fas fa-microphone-alt', title: 'VoiceLab', subtitle: '声感工坊', key: 'voicelab' },
    { icon: 'fas fa-brain', title: 'Soulflow Plan', subtitle: '灵流方案', key: 'plan' },
    { icon: 'fas fa-store', title: 'ZenMarket', subtitle: '香境商城', key: 'market' },
    { icon: 'fas fa-users', title: 'FlowZone', subtitle: '心流社区', key: 'community' },
    { icon: 'fas fa-user-circle', title: 'MySoul', subtitle: '我的', key: 'profile' },
  ];

  const recommendedItems: RecommendedItem[] = [
    {
      type: 'meditation',
      icon: 'fas fa-spa',
      title: 'Evening Calm',
      subtitle: '15 min meditation • Voice: Serene',
    },
    {
      type: 'article',
      icon: '',
      title: 'Incense for Better Sleep',
      subtitle: 'How natural aromas can improve your rest quality',
      description: 'How natural aromas can improve your rest quality',
      image: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca243c720c9b-ed87181a-13f2-4179-89b3-f4f6736fda8f.jpeg',
    },
    {
      type: 'product',
      icon: '',
      title: 'Sandalwood Essence',
      subtitle: 'Premium Soulflow Incense',
      price: '$24.99',
      image: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca243db7a033-fa1b3c65-2925-46fb-96d9-7dc6ede3a63e.jpeg',
    },
  ];

  const handleEnergyChange = (delta: number): void => {
    setEnergyLevel(prev => Math.max(0, Math.min(100, prev + delta)));
  };

  const handleQuickAccess = (key: string): void => {
    switch (key) {
      case 'voicelab':
        navigate('/voicelab');
        break;
      case 'plan':
        navigate('/soulflow-plan');
        break;
      case 'market':
        navigate('/zenmarket');
        break;
      case 'community':
        navigate('/flowzone');
        break;
      case 'profile':
        navigate('/mysoul');
        break;
      default:
        console.log(`Navigation to ${key} not implemented`);
    }
  };

  const handleLanguageToggle = (): void => {
    setSelectedLanguage(prev => prev === 'EN' ? 'ZH' : 'EN');
  };

  return (
    <div className="relative w-[390px] mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center pt-6 pr-6 pb-6 pl-6">
        <div className="flex items-center">
          <i className="fas fa-om text-2xl" style={{ color: 'rgba(110, 231, 183, 1)' }}></i>
          <h1 className="text-xl ml-2 font-medium">Soulflow</h1>
        </div>
        <div className="flex items-center">
          <div 
            className="glass-card flex items-center mr-4 pt-1 pr-3 pb-1 pl-3 rounded-full cursor-pointer"
            onClick={handleLanguageToggle}
          >
            <span className="text-sm">{selectedLanguage}</span>
            <i className="fas fa-chevron-down text-xs ml-1" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
          </div>
          <button className="glass-card flex justify-center items-center w-8 h-8 rounded-full">
            <i className="fas fa-cog" style={{ color: 'rgba(229, 231, 235, 1)' }}></i>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="overflow-hidden relative h-[200px] mt-2">
        <div className="particle-animation">
          <div className="gradient-bg absolute opacity-60 top-0 right-0 bottom-0 left-0"></div>
        </div>
        <div className="kanji-animation flex absolute justify-center items-center top-0 right-0 bottom-0 left-0">
          <h1 className="glowing-text text-5xl font-bold">灵の流动</h1>
        </div>
      </section>

      {/* Energy Dial */}
      <section className="flex relative justify-center -mt-10 z-10">
        <div className="energy-dial flex justify-center items-center w-[170px] h-[170px] rounded-full">
          <div className="dial-inner flex flex-col justify-center items-center w-[140px] h-[140px] rounded-full">
            <span className="text-xs mb-1" style={{ color: 'rgba(156, 163, 175, 1)' }}>
              Energy Stream
            </span>
            <span className="text-3xl font-bold" style={{ color: 'rgba(229, 231, 235, 1)' }}>
              {energyLevel}
            </span>
            <div className="flex mt-2">
              <button 
                className="flex justify-center items-center w-8 h-8 border border-green-200/30 rounded-full"
                onClick={() => handleEnergyChange(-5)}
              >
                <i className="fas fa-minus text-xs" style={{ color: 'rgba(110, 231, 183, 1)' }}></i>
              </button>
              <button 
                className="flex justify-center items-center w-8 h-8 ml-2 border border-green-200/30 rounded-full"
                onClick={() => handleEnergyChange(5)}
              >
                <i className="fas fa-plus text-xs" style={{ color: 'rgba(110, 231, 183, 1)' }}></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="mt-8 pr-6 pl-6">
        <h2 className="text-lg mb-4 font-medium">Quick Access</h2>
        <div className="overflow-x-auto flex gap-4 pb-4">
          {quickAccessItems.map((item) => (
            <div 
              key={item.key}
              className="glass-card flex flex-col shrink-0 justify-center items-center w-[150px] h-[120px] rounded-[12px] cursor-pointer hover:bg-opacity-80 transition-all"
              onClick={() => handleQuickAccess(item.key)}
            >
              <div className="gradient-bg flex justify-center items-center w-12 h-12 mb-2 rounded-full">
                <i className={item.icon} style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
              </div>
              <span className="text-sm font-medium">{item.title}</span>
              <span className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                {item.subtitle}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended For You */}
      <section className="mt-8 pr-6 pb-12 pl-6">
        <h2 className="text-lg mb-4 font-medium">Recommended For You</h2>
        
        {recommendedItems.map((item, index) => (
          <div key={index} className="glass-card mb-4 pt-4 pr-4 pb-4 pl-4 rounded-[12px]">
            {item.type === 'meditation' && (
              <>
                <div className="flex items-center">
                  <div className="gradient-bg flex justify-center items-center w-12 h-12 rounded-full">
                    <i className={item.icon} style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium">{item.title}</h3>
                    <p className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <div className="flex mt-3">
                  <button className="gradient-bg text-xs pt-2 pr-4 pb-2 pl-4 rounded-[8px]" style={{ color: 'rgba(255, 255, 255, 1)' }}>
                    Begin Session
                  </button>
                  <button className="flex justify-center items-center w-8 h-8 ml-2 border border-gray-400/30 rounded-[8px]">
                    <i className="fas fa-bookmark text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
                  </button>
                </div>
              </>
            )}
            
            {item.type === 'article' && (
              <div className="flex">
                <div className="flex-1">
                  <h3 className="text-sm font-medium">{item.title}</h3>
                  <p className="text-xs mt-1" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                    {item.description}
                  </p>
                  <button 
                    className="text-xs mt-3 pt-2 pr-4 pb-2 pl-4 border rounded-[8px]"
                    style={{ color: 'rgba(69, 104, 141, 1)', borderColor: 'rgba(69, 104, 141, 1)' }}
                  >
                    Read Article
                  </button>
                </div>
                {item.image && (
                  <div className="w-16 h-16 ml-3 rounded-[8px] overflow-hidden">
                    <img 
                      src={item.image} 
                      alt="Article thumbnail"
                      className="w-16 h-16 object-cover"
                    />
                  </div>
                )}
              </div>
            )}
            
            {item.type === 'product' && (
              <>
                <span className="text-xs block mb-1" style={{ color: 'rgba(110, 231, 183, 1)' }}>
                  Based on your preferences
                </span>
                <div className="flex">
                  {item.image && (
                    <div className="w-16 h-16 rounded-[8px] overflow-hidden">
                      <img 
                        src={item.image} 
                        alt="Product"
                        className="w-16 h-16 object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 ml-3">
                    <h3 className="text-sm font-medium">{item.title}</h3>
                    <p className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                      {item.subtitle}
                    </p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs font-medium">{item.price}</span>
                      <button className="gradient-bg text-xs pt-1 pr-3 pb-1 pl-3 rounded-[8px]" style={{ color: 'rgba(255, 255, 255, 1)' }}>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}

export default Home;