import { useState } from 'react';

interface WellnessScene {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

interface Product {
  id: string;
  name: string;
  price: string;
  rating: number;
  image: string;
  category: string;
}

function ZenMarket() {
  const [searchQuery, setSearchQuery] = useState<string>('');

  const wellnessScenes: WellnessScene[] = [
    {
      id: 'deep-sleep',
      title: 'Deep Sleep',
      subtitle: '安眠圣域',
      image: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca28ad582aff-2b2cba3d-1dac-40c9-bd13-7b5d8f33fc8f.jpeg'
    },
    {
      id: 'morning-focus',
      title: 'Morning Focus',
      subtitle: '晨曦专注',
      image: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca28ad5a74c4-e5da5205-2379-411d-9de6-502a29c6d70e.jpeg'
    },
    {
      id: 'zen-space',
      title: 'Zen Space',
      subtitle: '禅意空间',
      image: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca28b0f326e5-ccb94f27-6f89-4ee1-b839-374327ea2741.jpeg'
    },
    {
      id: 'meditation-garden',
      title: 'Meditation Garden',
      subtitle: '冥想花园',
      image: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca28d1801979-4bb7efce-d6b0-4f25-880a-a97e19dec45f.jpeg'
    }
  ];

  const featuredProducts: Product[] = [
    {
      id: '1',
      name: 'Sandalwood Essence Incense',
      price: '$24.99',
      rating: 4.8,
      image: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca243db7a033-fa1b3c65-2925-46fb-96d9-7dc6ede3a63e.jpeg',
      category: 'Incense'
    },
    {
      id: '2',
      name: 'Lavender Sleep Blend',
      price: '$19.99',
      rating: 4.9,
      image: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca243c720c9b-ed87181a-13f2-4179-89b3-f4f6736fda8f.jpeg',
      category: 'Essential Oils'
    },
    {
      id: '3',
      name: 'Ceramic Meditation Bowl',
      price: '$34.99',
      rating: 4.7,
      image: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca28ad582aff-2b2cba3d-1dac-40c9-bd13-7b5d8f33fc8f.jpeg',
      category: 'Accessories'
    },
    {
      id: '4',
      name: 'Bamboo Incense Holder',
      price: '$12.99',
      rating: 4.6,
      image: 'https://motiff-dev.fbcontent.cn/private/resource/image/197ca28b0f326e5-ccb94f27-6f89-4ee1-b839-374327ea2741.jpeg',
      category: 'Accessories'
    }
  ];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchQuery(e.target.value);
  };

  const handleSceneClick = (sceneId: string): void => {
    console.log(`Navigate to scene: ${sceneId}`);
  };

  const handleProductClick = (productId: string): void => {
    console.log(`View product: ${productId}`);
  };

  const handleAddToCart = (productId: string): void => {
    console.log(`Add to cart: ${productId}`);
  };

  const renderStars = (rating: number): JSX.Element => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <i key={i} className="fas fa-star text-xs product-rating"></i>
      );
    }
    
    if (hasHalfStar) {
      stars.push(
        <i key={fullStars} className="fas fa-star-half-alt text-xs product-rating"></i>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <i key={fullStars + (hasHalfStar ? 1 : 0) + i} className="far fa-star text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
      );
    }

    return <span className="flex items-center">{stars}</span>;
  };

  return (
    <div className="relative w-[390px] mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center pt-4 pr-6 pb-4 pl-6">
        <div className="flex items-center">
          <i className="fas fa-store text-2xl" style={{ color: 'rgba(110, 231, 183, 1)' }}></i>
          <h1 className="text-xl ml-2 font-medium">ZenMarket</h1>
          <span className="text-xs ml-1" style={{ color: 'rgba(156, 163, 175, 1)' }}>香境商城</span>
        </div>
        <div className="flex items-center">
          <button className="glass-card flex justify-center items-center w-8 h-8 mr-3 rounded-full">
            <i className="fas fa-shopping-cart" style={{ color: 'rgba(229, 231, 235, 1)' }}></i>
          </button>
          <button className="glass-card flex justify-center items-center w-8 h-8 rounded-full">
            <i className="fas fa-user-circle" style={{ color: 'rgba(229, 231, 235, 1)' }}></i>
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <div className="mb-6 pr-6 pl-6" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="glass-card flex items-center pt-2 pr-4 pb-2 pl-4 rounded-[8px]">
          <i className="fas fa-search mr-2" style={{ color: 'rgba(156, 163, 175, 1)' }}></i>
          <input 
            type="text" 
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search for wellness products..."
            className="bg-transparent w-full outline-none border-none text-sm"
            style={{ color: 'rgba(229, 231, 235, 1)' }}
          />
        </div>
      </div>

      {/* Wellness Scenes */}
      <section className="mb-6 pr-6 pl-6" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <h2 className="text-base mb-3 font-medium">Wellness Scenes</h2>
        <div className="scrollbar-hide overflow-x-auto flex gap-3 pb-2">
          {wellnessScenes.map((scene) => (
            <div 
              key={scene.id}
              className="glass-card overflow-hidden relative flex-shrink-0 w-[150px] h-[90px] rounded-[12px] cursor-pointer"
              onClick={() => handleSceneClick(scene.id)}
            >
              <div 
                className="absolute top-0 right-0 bottom-0 left-0 opacity-60"
                style={{
                  backgroundImage: `url(${scene.image})`,
                  backgroundPosition: 'center',
                  backgroundSize: 'cover'
                }}
              ></div>
              <div className="flex relative flex-col justify-end h-full pt-3 pr-3 pb-3 pl-3">
                <h3 className="text-sm font-medium m-0">{scene.title}</h3>
                <p className="text-xs m-0" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                  {scene.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mb-6 pr-6 pl-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-base font-medium">Featured Products</h2>
          <button className="text-sm" style={{ color: 'rgba(110, 231, 183, 1)' }}>
            View All
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {featuredProducts.map((product) => (
            <div 
              key={product.id}
              className="glass-card overflow-hidden rounded-[12px] cursor-pointer"
              onClick={() => handleProductClick(product.id)}
            >
              <div 
                className="h-32 bg-cover bg-center"
                style={{ backgroundImage: `url(${product.image})` }}
              ></div>
              <div className="pt-3 pr-3 pb-3 pl-3">
                <span className="text-xs mb-1 block" style={{ color: 'rgba(110, 231, 183, 1)' }}>
                  {product.category}
                </span>
                <h3 className="text-sm font-medium mb-2 line-clamp-2">{product.name}</h3>
                <div className="flex items-center mb-2">
                  {renderStars(product.rating)}
                  <span className="text-xs ml-2" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                    ({product.rating})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{product.price}</span>
                  <button 
                    className="gradient-bg text-xs pt-1 pr-3 pb-1 pl-3 rounded-[6px]"
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(product.id); }}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mb-6 pr-6 pl-6">
        <h2 className="text-base mb-3 font-medium">Shop by Category</h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { name: 'Incense', icon: 'fas fa-fire', count: '24 items' },
            { name: 'Essential Oils', icon: 'fas fa-tint', count: '18 items' },
            { name: 'Candles', icon: 'fas fa-fire-alt', count: '12 items' },
            { name: 'Crystals', icon: 'fas fa-gem', count: '16 items' },
            { name: 'Accessories', icon: 'fas fa-spa', count: '20 items' },
            { name: 'Gift Sets', icon: 'fas fa-gift', count: '8 items' },
          ].map((category) => (
            <div key={category.name} className="glass-card pt-4 pr-3 pb-4 pl-3 rounded-[12px] text-center cursor-pointer">
              <div className="gradient-bg flex justify-center items-center w-12 h-12 mx-auto mb-2 rounded-full">
                <i className={category.icon} style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
              </div>
              <h3 className="text-sm font-medium mb-1">{category.name}</h3>
              <p className="text-xs" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                {category.count}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offers */}
      <section className="mb-20 pr-6 pl-6">
        <h2 className="text-base mb-4 font-medium">Special Offers</h2>
        <div className="glass-card pt-4 pr-4 pb-4 pl-4 rounded-[12px]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium mb-1">First Order Discount</h3>
              <p className="text-xs mb-2" style={{ color: 'rgba(156, 163, 175, 1)' }}>
                Get 20% off your first purchase
              </p>
              <button className="gradient-bg text-xs pt-2 pr-4 pb-2 pl-4 rounded-[8px]" style={{ color: 'rgba(255, 255, 255, 1)' }}>
                Use Code: WELCOME20
              </button>
            </div>
            <div className="gradient-bg flex justify-center items-center w-16 h-16 rounded-full">
              <i className="fas fa-percentage text-xl" style={{ color: 'rgba(255, 255, 255, 1)' }}></i>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ZenMarket;