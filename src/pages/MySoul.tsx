import { useState } from 'react';

interface VoiceRecording {
  id: string;
  title: string;
  duration: string;
  createdAt: string;
  icon: string;
}

function MySoul() {
  const [userProfile] = useState({
    name: 'Emma Chen',
    membership: 'Premium Member',
    avatar: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca27c3bb1853-16ca1334-5b09-4001-b461-aa0f5a232f52.jpeg'
  });

  const voiceRecordings: VoiceRecording[] = [
    {
      id: '1',
      title: 'Meditation Guide',
      duration: '2:34',
      createdAt: '3 days ago',
      icon: 'fas fa-microphone-alt'
    },
    {
      id: '2',
      title: 'Morning Affirmations',
      duration: '1:47',
      createdAt: '1 week ago',
      icon: 'fas fa-sun'
    },
    {
      id: '3',
      title: 'Bedtime Stories',
      duration: '4:12',
      createdAt: '2 weeks ago',
      icon: 'fas fa-moon'
    },
    {
      id: '4',
      title: 'Focus Mantras',
      duration: '3:05',
      createdAt: '1 month ago',
      icon: 'fas fa-brain'
    }
  ];

  const handleEditProfile = (): void => {
    console.log('Edit profile clicked');
  };

  const handleAccountSettings = (): void => {
    console.log('Account settings clicked');
  };

  const handleAddVoice = (): void => {
    console.log('Add voice clicked');
  };

  const handlePlayVoice = (voiceId: string): void => {
    console.log(`Playing voice ${voiceId}`);
  };

  const handleVoiceOptions = (voiceId: string): void => {
    console.log(`Voice options for ${voiceId}`);
  };

  return (
    <div className="relative w-[390px] mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center pt-6 pr-6 pb-6 pl-6">
        <div className="flex items-center">
          <i className="fas fa-om text-2xl" style={{ color: 'rgba(110, 231, 183, 1)' }}></i>
          <h1 className="text-xl ml-2 font-medium">MySoul</h1>
        </div>
        <div className="flex items-center">
          <button className="glass-card flex justify-center items-center w-8 h-8 rounded-full">
            <i className="fas fa-cog" style={{ color: 'rgba(229, 231, 235, 1)' }}></i>
          </button>
        </div>
      </header>

      {/* Profile Section */}
      <section className="glass-card mt-4 mr-6 mb-4 ml-6 pt-4 pr-4 pb-4 pl-4 rounded-[12px]">
        <div className="flex items-center">
          <div className="relative">
            <img 
              src={userProfile.avatar}
              alt="User profile" 
              className="w-[70px] h-[70px] object-cover rounded-full"
            />
            <div 
              className="gradient-bg flex absolute justify-center items-center w-[20px] h-[20px] rounded-full right-0 bottom-0 cursor-pointer"
              onClick={handleEditProfile}
            >
              <i className="fas fa-pencil-alt text-xs" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
            </div>
          </div>
          <div className="ml-4">
            <h2 className="text-lg font-medium m-0">{userProfile.name}</h2>
            <p className="text-sm mt-1 m-0" style={{ color: 'rgba(156, 163, 175, 1)' }}>
              {userProfile.membership}
            </p>
            <div className="flex items-center mt-2">
              <a 
                href="#" 
                className="flex items-center text-xs"
                style={{ color: 'rgba(110, 231, 183, 1)' }}
                onClick={(e) => { e.preventDefault(); handleAccountSettings(); }}
              >
                <span>Account Settings</span>
                <i className="fas fa-chevron-right ml-1" style={{ fontSize: '0.625rem' }}></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Voice Vault Section */}
      <section className="mt-6 mr-6 mb-6 ml-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium m-0">Voice Vault</h2>
          <button 
            className="gradient-bg flex items-center pt-2 pr-2 pb-2 pl-2 rounded-[8px]"
            onClick={handleAddVoice}
          >
            <i className="fas fa-plus text-xs" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
            <span className="text-xs ml-1" style={{ color: 'rgba(255, 255, 255, 1)' }}>Add Voice</span>
          </button>
        </div>

        <div className="glass-card overflow-hidden rounded-[12px]">
          {voiceRecordings.map((voice, index) => (
            <div 
              key={voice.id} 
              className={`flex justify-between items-center pt-4 pr-4 pb-4 pl-4 ${
                index < voiceRecordings.length - 1 ? 'border-b border-solid' : ''
              }`}
              style={{ borderColor: 'rgba(26, 32, 44, 0.3)' }}
            >
              <div className="flex items-center">
                <div className="gradient-bg flex justify-center items-center w-10 h-10 rounded-full">
                  <i className={voice.icon} style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium m-0">{voice.title}</h3>
                  <p className="text-xs mt-1 m-0" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                    {voice.duration} • Created {voice.createdAt}
                  </p>
                </div>
              </div>
              <div className="flex">
                <button 
                  className="flex justify-center items-center w-8 h-8 rounded-[8px]"
                  onClick={() => handlePlayVoice(voice.id)}
                >
                  <i className="fas fa-play text-xs" style={{ color: 'rgba(110, 231, 183, 1)' }}></i>
                </button>
                <button 
                  className="flex justify-center items-center w-8 h-8 ml-2 rounded-[8px]"
                  onClick={() => handleVoiceOptions(voice.id)}
                >
                  <i className="fas fa-ellipsis-v text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="mt-6 mr-6 mb-6 ml-6">
        <h2 className="text-lg font-medium mb-4">Your Journey</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card pt-4 pr-4 pb-4 pl-4 rounded-[12px] text-center">
            <div className="gradient-bg flex justify-center items-center w-12 h-12 mx-auto mb-2 rounded-full">
              <i className="fas fa-calendar-alt" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
            </div>
            <h3 className="text-2xl font-bold mb-1">47</h3>
            <p className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>Days Streak</p>
          </div>
          <div className="glass-card pt-4 pr-4 pb-4 pl-4 rounded-[12px] text-center">
            <div className="gradient-bg flex justify-center items-center w-12 h-12 mx-auto mb-2 rounded-full">
              <i className="fas fa-clock" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
            </div>
            <h3 className="text-2xl font-bold mb-1">156</h3>
            <p className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>Hours Meditated</p>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="mt-6 mr-6 mb-12 ml-6">
        <h2 className="text-lg font-medium mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { activity: 'Completed Evening Calm session', time: '2 hours ago', icon: 'fas fa-check-circle' },
            { activity: 'Added new voice recording', time: '1 day ago', icon: 'fas fa-microphone-alt' },
            { activity: 'Purchased Sandalwood Essence', time: '3 days ago', icon: 'fas fa-shopping-bag' },
          ].map((item, index) => (
            <div key={index} className="glass-card flex items-center pt-3 pr-3 pb-3 pl-3 rounded-[8px]">
              <div className="gradient-bg flex justify-center items-center w-8 h-8 rounded-full mr-3">
                <i className={`${item.icon} text-xs`} style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{item.activity}</p>
                <p className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default MySoul;