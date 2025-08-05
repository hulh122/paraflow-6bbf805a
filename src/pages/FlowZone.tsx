import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface FilterTag {
  id: string;
  label: string;
  icon: string;
  active: boolean;
}

interface Post {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
}

function FlowZone() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<string>('trending');

  const filterTags: FilterTag[] = [
    { id: 'trending', label: 'Trending', icon: 'fas fa-fire', active: true },
    { id: 'morning-calm', label: '#MorningCalm', icon: 'fas fa-hashtag', active: false },
    { id: 'focus-breathe', label: '#FocusBreathe', icon: 'fas fa-hashtag', active: false },
    { id: 'featured', label: 'Featured', icon: 'fas fa-star', active: false },
  ];

  const posts: Post[] = [
    {
      id: '1',
      author: 'Sarah Chen',
      content: 'Just finished my 30-minute morning meditation. The forest soundscape was perfect for clearing my mind before the busy day ahead. 🌿✨',
      timestamp: '2 hours ago',
      likes: 24,
      comments: 8,
    },
    {
      id: '2',
      author: 'Marcus Johnson',
      content: 'Loving the new voice cloning feature! Having a meditation guide that sounds like my grandmother brings such comfort and peace. 💛',
      timestamp: '4 hours ago',
      likes: 47,
      comments: 15,
    },
    {
      id: '3',
      author: 'Luna Park',
      content: 'The sandalwood incense from ZenMarket arrived today. The scent is absolutely divine - perfect for my evening ritual. 🕯️',
      timestamp: '6 hours ago',
      likes: 31,
      comments: 12,
    },
  ];

  const handleFilterClick = (filterId: string): void => {
    setActiveFilter(filterId);
  };

  const handleNavigation = (page: string): void => {
    switch (page) {
      case 'home':
        navigate('/');
        break;
      case 'voicelab':
        navigate('/voicelab');
        break;
      case 'market':
        navigate('/zenmarket');
        break;
      case 'profile':
        navigate('/mysoul');
        break;
      default:
        console.log(`Navigate to ${page}`);
    }
  };

  const handleNewPost = (): void => {
    console.log('Creating new post...');
  };

  return (
    <div className="relative w-[390px] mx-auto">
      {/* Sticky Header */}
      <header 
        className="flex sticky justify-between items-center pt-6 pr-6 pb-6 pl-6 top-0 z-20"
        style={{ backgroundColor: 'rgba(8, 11, 20, 0.9)', backdropFilter: 'blur(8px)' }}
      >
        <div className="flex items-center">
          <i className="fas fa-users text-2xl" style={{ color: 'rgba(110, 231, 183, 1)' }}></i>
          <h1 className="text-xl ml-2 font-medium">FlowZone</h1>
          <span className="text-xs ml-2" style={{ color: 'rgba(156, 163, 175, 1)' }}>心流社区</span>
        </div>
        <div className="flex items-center">
          <button className="glass-card flex justify-center items-center w-8 h-8 mr-3 rounded-full">
            <i className="fas fa-search text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}></i>
          </button>
          <button className="glass-card flex justify-center items-center w-8 h-8 rounded-full">
            <i className="fas fa-bell text-sm" style={{ color: 'rgba(229, 231, 235, 1)' }}></i>
          </button>
        </div>
      </header>

      {/* Filter Tags */}
      <section className="overflow-x-auto whitespace-nowrap pt-3 pr-6 pb-3 pl-6">
        <div className="inline-flex gap-3">
          {filterTags.map((tag) => (
            <div 
              key={tag.id}
              className={`glass-card flex items-center pt-2 pr-4 pb-2 pl-4 rounded-full cursor-pointer transition-all`}
              onClick={() => handleFilterClick(tag.id)}
            >
              <i 
                className={`${tag.icon} text-xs`}
                style={{ 
                  color: activeFilter === tag.id ? 'rgba(110, 231, 183, 1)' : 'rgba(156, 163, 175, 1)'
                }}
              ></i>
              <span 
                className={`ml-2 text-sm ${activeFilter === tag.id ? 'font-medium' : ''}`}
                style={{ 
                  color: activeFilter === tag.id ? 'rgba(110, 231, 183, 1)' : 'rgba(156, 163, 175, 1)'
                }}
              >
                {tag.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Posts Content */}
      <section className="pt-4 pr-6 pb-20 pl-6">
        {posts.map((post) => (
          <div key={post.id} className="glass-card mb-4 pt-4 pr-4 pb-4 pl-4 rounded-[12px]">
            <div className="flex items-start">
              <div 
                className="flex justify-center items-center w-10 h-10 rounded-full mr-3"
                style={{ backgroundImage: 'linear-gradient(to right, rgba(90, 44, 135, 1), rgba(48, 157, 159, 1))' }}
              >
                <i className="fas fa-user" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
              </div>
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <h3 className="text-sm font-medium mr-2">{post.author}</h3>
                  <span className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                    {post.timestamp}
                  </span>
                </div>
                <p className="text-sm mb-3 leading-relaxed">{post.content}</p>
                <div className="flex items-center gap-6">
                  <button className="flex items-center">
                    <i 
                      className="fas fa-heart text-xs mr-2" 
                      style={{ color: 'rgba(156, 163, 175, 1)' }}
                    ></i>
                    <span className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                      {post.likes}
                    </span>
                  </button>
                  <button className="flex items-center">
                    <i 
                      className="fas fa-comment text-xs mr-2" 
                      style={{ color: 'rgba(156, 163, 175, 1)' }}
                    ></i>
                    <span className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                      {post.comments}
                    </span>
                  </button>
                  <button className="flex items-center">
                    <i 
                      className="fas fa-share text-xs mr-2" 
                      style={{ color: 'rgba(156, 163, 175, 1)' }}
                    ></i>
                    <span className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                      Share
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Floating Action Button */}
      <div className="fixed right-6 bottom-6 z-30">
        <button 
          className="gradient-bg flex justify-center items-center w-14 h-14 rounded-full"
          style={{ boxShadow: '0 0 20px rgba(90, 44, 135, 0.4)' }}
          onClick={handleNewPost}
        >
          <i className="fas fa-plus text-xl" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
        </button>
      </div>

      {/* Bottom Navigation */}
      <nav 
        className="glass-card flex fixed justify-around w-[390px] pt-3 pb-3 rounded-t-[16px] bottom-0 z-20"
        style={{ paddingRight: 0, paddingLeft: 0 }}
      >
        <a 
          href="#" 
          className="flex flex-col items-center"
          onClick={(e) => { e.preventDefault(); handleNavigation('home'); }}
        >
          <i className="fas fa-home text-xl" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
          <span className="text-xs mt-1" style={{ color: 'rgba(156, 163, 175, 1)' }}>Home</span>
        </a>
        <a 
          href="#" 
          className="flex flex-col items-center"
          onClick={(e) => { e.preventDefault(); handleNavigation('voicelab'); }}
        >
          <i className="fas fa-microphone-alt text-xl" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
          <span className="text-xs mt-1" style={{ color: 'rgba(156, 163, 175, 1)' }}>VoiceLab</span>
        </a>
        <a 
          href="#" 
          className="flex flex-col items-center"
          onClick={(e) => { e.preventDefault(); handleNavigation('flowzone'); }}
        >
          <i className="fas fa-users text-xl" style={{ color: 'rgba(110, 231, 183, 1)' }}></i>
          <span className="text-xs mt-1" style={{ color: 'rgba(110, 231, 183, 1)' }}>FlowZone</span>
        </a>
        <a 
          href="#" 
          className="flex flex-col items-center"
          onClick={(e) => { e.preventDefault(); handleNavigation('market'); }}
        >
          <i className="fas fa-store text-xl" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
          <span className="text-xs mt-1" style={{ color: 'rgba(156, 163, 175, 1)' }}>ZenMarket</span>
        </a>
        <a 
          href="#" 
          className="flex flex-col items-center"
          onClick={(e) => { e.preventDefault(); handleNavigation('profile'); }}
        >
          <i className="fas fa-user-circle text-xl" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
          <span className="text-xs mt-1" style={{ color: 'rgba(156, 163, 175, 1)' }}>MySoul</span>
        </a>
      </nav>
    </div>
  );
}

export default FlowZone;