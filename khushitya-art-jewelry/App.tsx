import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Heart, Star, Gem, Shield, MessageCircle, ArrowRight, ChevronRight } from 'lucide-react';
import { PRODUCTS, FEATURES } from './constants';
import { CATEGORIES, INSTAGRAM_LINK, WHATSAPP_NUMBER } from './types';
import { SectionHeader, ProductCard } from './components/SharedComponents';

// --- Scroll Animation Hook ---
const useScrollAnimation = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => elements.forEach(el => observer.unobserve(el));
  }); // Re-run on every render to catch new elements
};

// --- Layout Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setIsOpen(false), [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Earrings', path: '/category/earring' },
    { name: 'Bracelets', path: '/category/bracelet' },
    { name: 'Keychains', path: '/category/keychain' },
    { name: 'DIY Art', path: '/category/diy_art' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    // Sticky Navbar with Solid Background for Premium/Clean Look
    <nav className="fixed w-full z-50 bg-white shadow-md border-b-2 border-gold-200 top-0">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="group flex flex-col items-center">
           <span className="text-2xl md:text-3xl font-royal font-bold tracking-widest text-royal-900">
             KHUSHITYA
           </span>
           <span className="text-[10px] md:text-xs font-serif italic tracking-[0.3em] text-gold-600 -mt-1">
             ROYAL ARTISTRY
           </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`relative text-xs font-bold tracking-widest uppercase transition-all hover:text-gold-600 py-2
                ${location.pathname === link.path ? 'text-gold-600' : 'text-slate-800'}
              `}
            >
              {link.name}
              {/* Underline Effect */}
              <span className={`absolute bottom-0 left-0 h-[2px] bg-gold-500 transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          ))}
          <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" 
             className="p-2 rounded-full border border-gold-200 text-royal-900 hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all">
            <Instagram size={18} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="xl:hidden text-royal-900 p-1" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`xl:hidden fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-6 transition-all duration-500 transform ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <button className="absolute top-6 right-6 text-royal-800" onClick={() => setIsOpen(false)}>
          <X size={32} />
        </button>
        {navLinks.map((link) => (
          <Link 
            key={link.path} 
            to={link.path} 
            className="text-xl font-royal font-bold text-royal-900 hover:text-gold-600 tracking-wider"
          >
            {link.name.toUpperCase()}
          </Link>
        ))}
        <div className="mt-8 w-16 h-1 bg-gold-400"></div>
        <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-royal-800 font-bold mt-2">
           <Instagram size={24} /> @khushitya_art
        </a>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-royal-900 text-gold-100 pt-20 pb-10 border-t-8 border-gold-500">
    <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12">
      <div className="space-y-6">
        <div>
          <h3 className="text-3xl font-royal font-bold text-white mb-1">KHUSHITYA</h3>
          <p className="text-sm font-serif italic text-gold-400 tracking-widest">ART & JEWELRY</p>
        </div>
        <p className="text-royal-100 leading-relaxed font-light">
          Handcrafted with passion, designed for royalty. Every piece tells a unique story of elegance and art.
        </p>
        <div className="flex gap-4 pt-4">
          <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="bg-royal-800 border border-gold-500/30 p-3 rounded-full text-gold-400 hover:bg-gold-500 hover:text-royal-900 transition-all duration-300">
            <Instagram size={20} />
          </a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="bg-royal-800 border border-gold-500/30 p-3 rounded-full text-gold-400 hover:bg-gold-500 hover:text-royal-900 transition-all duration-300">
            <MessageCircle size={20} />
          </a>
        </div>
      </div>
      <div>
        <h4 className="text-lg font-royal font-bold mb-6 text-white border-b border-gold-500/50 pb-2 inline-block">Collections</h4>
        <ul className="space-y-3 font-serif">
          <li><Link to="/category/earring" className="hover:text-gold-400 hover:translate-x-2 transition-transform inline-block">Earrings</Link></li>
          <li><Link to="/category/bracelet" className="hover:text-gold-400 hover:translate-x-2 transition-transform inline-block">Bracelets</Link></li>
          <li><Link to="/category/keychain" className="hover:text-gold-400 hover:translate-x-2 transition-transform inline-block">Keychains</Link></li>
          <li><Link to="/category/diy_art" className="hover:text-gold-400 hover:translate-x-2 transition-transform inline-block">DIY Art</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-lg font-royal font-bold mb-6 text-white border-b border-gold-500/50 pb-2 inline-block">Client Service</h4>
        <p className="text-royal-100 mb-3 font-light">Available for custom orders & inquiries.</p>
        <p className="text-gold-300 mb-2 font-bold font-serif text-lg">+91 {WHATSAPP_NUMBER.slice(2)}</p>
        <button 
          onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank')}
          className="mt-6 px-8 py-3 bg-gradient-gold text-royal-900 font-bold tracking-wide rounded-sm hover:scale-105 transition-transform shadow-lg shadow-gold-900/20"
        >
          WHATSAPP CHAT
        </button>
      </div>
    </div>
    <div className="text-center mt-16 pt-8 border-t border-royal-800 text-royal-400 text-sm font-serif">
      © 2024 Khushitya Art. All Rights Reserved. Designed for Royalty.
    </div>
  </footer>
);

const FloatingWhatsApp = () => (
  <div 
    className="fixed bottom-8 right-8 z-40 animate-bounce cursor-pointer group"
    onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Namaste Khushitya Art, I have a query about your products.`, '_blank')}
  >
    <div className="relative">
      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-25"></div>
      <div className="bg-gradient-to-tr from-green-600 to-green-400 text-white p-4 rounded-full shadow-2xl shadow-green-900/30 group-hover:scale-110 transition-transform">
        <MessageCircle size={32} />
      </div>
    </div>
  </div>
);

// --- Page Components ---

const HomePage = () => {
  useScrollAnimation();
  const popularProducts = PRODUCTS.slice(0, 4);

  const getIcon = (name: string) => {
    switch(name) {
      case 'gem': return <Gem size={32} strokeWidth={1.5} />;
      case 'heart': return <Heart size={32} strokeWidth={1.5} />;
      case 'shield': return <Shield size={32} strokeWidth={1.5} />;
      case 'star': return <Star size={32} strokeWidth={1.5} />;
      default: return <Star size={32} strokeWidth={1.5} />;
    }
  };

  return (
    <div className="overflow-hidden pt-[72px]">
      {/* Hero Section */}
      <div className="relative h-[85vh] w-full flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=2075&auto=format&fit=crop" 
            alt="Royal Jewelry Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-royal-900/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-royal-900 via-transparent to-royal-900/30"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-on-scroll is-visible">
          <div className="mb-4 inline-block border-b-2 border-gold-400 pb-1">
            <span className="text-gold-300 font-serif italic text-lg md:text-xl tracking-widest">Handcrafted Excellence</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-royal font-bold text-white mb-6 drop-shadow-2xl leading-tight">
            Wear Your <span className="text-transparent bg-clip-text bg-gradient-gold">Royalty</span>
          </h1>
          <p className="text-lg md:text-2xl text-royal-100 mb-10 font-light font-serif tracking-wide max-w-2xl mx-auto leading-relaxed">
            Exquisite resin jewelry designed to reflect your inner elegance.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Link to="/shop" className="hover-shine bg-gold-500 text-royal-900 px-10 py-4 rounded-sm text-lg font-bold tracking-widest hover:bg-gold-400 transition-all shadow-xl shadow-gold-900/20">
              EXPLORE COLLECTION
            </Link>
            <Link to="/contact" className="px-10 py-4 border border-white/30 backdrop-blur-sm text-white rounded-sm text-lg font-bold tracking-widest hover:bg-white hover:text-royal-900 transition-all">
              CUSTOM DESIGN
            </Link>
          </div>
        </div>
      </div>

      {/* Categories Grid - Circles ("Ciral") as requested */}
      <section className="py-20 bg-royal-50 relative">
        <div className="container mx-auto px-4">
          <SectionHeader title="Our Collections" subtitle="Explore our wide range of handcrafted beauties" />
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {CATEGORIES.map((cat, idx) => (
              <Link to={`/category/${cat.id}`} key={cat.id} className="group animate-on-scroll flex flex-col items-center">
                {/* Circular Image Container */}
                <div className="relative w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-gold-300 shadow-xl group-hover:shadow-2xl group-hover:shadow-gold-200 transition-all duration-500">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  {/* Gold Overlay on Hover */}
                  <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/20 transition-colors duration-300"></div>
                </div>
                
                {/* Category Name Below */}
                <h3 className="mt-6 text-lg md:text-xl font-royal font-bold text-royal-900 tracking-wider group-hover:text-gold-600 transition-colors">
                  {cat.name}
                </h3>
                <div className="h-0.5 w-0 bg-gold-500 mt-2 transition-all duration-300 group-hover:w-12"></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader title="Popular Products" subtitle="Most loved pieces by our royal customers" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-16 animate-on-scroll">
            <Link to="/shop" className="group inline-flex items-center gap-2 px-8 py-3 border-2 border-royal-800 text-royal-800 font-bold tracking-widest hover:bg-royal-800 hover:text-gold-100 transition-colors">
              VIEW ALL PRODUCTS <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features / Promises - Updated Content */}
      <section className="py-24 bg-royal-900 text-white relative overflow-hidden">
        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, #d4af37 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-royal font-bold text-gold-200 mb-4">The Khushitya Promise</h2>
            <div className="h-1 w-24 bg-gold-500 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="animate-on-scroll bg-white/5 backdrop-blur-sm p-8 rounded-lg border border-white/10 hover:border-gold-500/50 transition-all duration-500 hover:-translate-y-2 group">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-royal-800 to-royal-950 flex items-center justify-center text-gold-400 mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-black/30 border border-gold-500/20">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="text-xl font-bold mb-4 font-royal text-gold-100 h-14 flex items-center justify-center">{feature.title}</h3>
                <p className="text-royal-100/80 text-sm leading-relaxed font-sans">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Order Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-royal-800">
           <img src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=2031&auto=format&fit=crop" className="w-full h-full object-cover opacity-20 mix-blend-overlay" alt="Art texture" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10 animate-on-scroll">
          <h2 className="text-4xl md:text-6xl font-royal font-bold text-white mb-6">Create Your Masterpiece</h2>
          <p className="text-xl text-gold-100 mb-10 max-w-2xl mx-auto font-serif italic">
            "Your imagination, our craftsmanship. Let's create something timeless."
          </p>
          <button 
             onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hello, I want to discuss a custom jewelry design.`, '_blank')}
            className="hover-shine bg-gold-500 text-royal-900 px-12 py-4 rounded-sm text-lg font-bold tracking-widest hover:bg-white transition-all shadow-2xl shadow-gold-900/30"
          >
            START CUSTOM ORDER
          </button>
        </div>
      </section>
    </div>
  );
};

const ShopPage = ({ filterCategory }: { filterCategory?: string }) => {
  useScrollAnimation();
  const [filteredProducts, setFilteredProducts] = useState(PRODUCTS);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (filterCategory) {
      setFilteredProducts(PRODUCTS.filter(p => p.category === filterCategory));
    } else {
      setFilteredProducts(PRODUCTS);
    }
  }, [filterCategory]);

  const categoryName = filterCategory 
    ? CATEGORIES.find(c => c.id === filterCategory)?.name 
    : "All Collections";

  return (
    <div className="pt-32 pb-20 min-h-screen bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center animate-on-scroll is-visible">
           <span className="text-gold-600 font-serif italic text-lg block mb-2">Discover</span>
           <h1 className="text-5xl md:text-6xl font-royal font-bold text-royal-900 mb-6">{categoryName}</h1>
           <div className="h-[2px] w-20 bg-gold-400 mx-auto"></div>
        </div>
        
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-lg shadow-inner border border-stone-100">
            <h3 className="text-2xl text-slate-400 font-serif">Collection arriving soon...</h3>
            <Link to="/shop" className="text-royal-600 mt-6 inline-block hover:text-gold-600 font-bold uppercase tracking-wide border-b border-royal-600 pb-1">Browse Other Collections</Link>
          </div>
        )}
      </div>
    </div>
  );
};

const AboutPage = () => {
  useScrollAnimation();
  return (
    <div className="pt-32 pb-20 min-h-screen bg-stone-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <SectionHeader title="Our Story" subtitle="Where passion meets perfection" />
        
        <div className="bg-white p-8 md:p-16 rounded-sm shadow-xl border-t-4 border-gold-500 animate-on-scroll">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-12">
            <div className="w-full md:w-1/2">
               <img src="https://images.unsplash.com/photo-1617038224558-28ad3fb558a7?q=80&w=1974&auto=format&fit=crop" alt="Making Jewelry" className="rounded-sm shadow-lg border-4 border-royal-50 w-full" />
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-3xl font-royal font-bold text-royal-800 mb-6">Artistry in Every Drop</h3>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed font-serif">
                Welcome to <span className="font-bold text-royal-700">Khushitya Art</span>. We believe that jewelry is more than just an accessory—it's a form of self-expression, a memory preserved in time.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed font-serif">
                Our journey creates a bridge between nature's beauty and modern elegance. Using high-grade resin, we encapsulate delicate flowers, gold flakes, and vibrant colors to create pieces that are truly one-of-a-kind.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12 bg-royal-50 p-8 rounded-sm">
             <div>
                <h4 className="text-xl font-royal font-bold text-royal-800 mb-4 border-b border-gold-300 pb-2 inline-block">Our Mission</h4>
                <p className="text-slate-700 italic">"To provide premium, handcrafted jewelry that allows every individual to wear their unique story with pride and elegance."</p>
             </div>
             <div>
                <h4 className="text-xl font-royal font-bold text-royal-800 mb-4 border-b border-gold-300 pb-2 inline-block">Why Us?</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-slate-700"><Gem size={16} className="text-gold-500" /> Premium Resin Quality</li>
                  <li className="flex items-center gap-2 text-slate-700"><Heart size={16} className="text-gold-500" /> Hypoallergenic Materials</li>
                  <li className="flex items-center gap-2 text-slate-700"><Star size={16} className="text-gold-500" /> Unlimited Customization</li>
                </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => {
  useScrollAnimation();
  return (
    <div className="pt-32 pb-20 min-h-screen bg-stone-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeader title="Get In Touch" subtitle="We are here to assist you" />
        
        <div className="grid md:grid-cols-2 gap-8 animate-on-scroll">
          <div className="bg-white p-10 rounded-sm shadow-lg border-l-4 border-green-500 hover:shadow-2xl transition-all">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-6">
              <MessageCircle size={32} />
            </div>
            <h3 className="text-2xl font-royal font-bold mb-2 text-slate-800">WhatsApp Support</h3>
            <p className="text-slate-500 mb-6 font-serif">Immediate assistance for orders and customization.</p>
            <button 
               onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank')}
              className="w-full bg-green-600 text-white px-8 py-3 rounded-sm font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-200 uppercase tracking-widest"
            >
              Chat Now
            </button>
          </div>

          <div className="bg-white p-10 rounded-sm shadow-lg border-l-4 border-royal-500 hover:shadow-2xl transition-all">
            <div className="w-16 h-16 bg-royal-50 text-royal-600 rounded-full flex items-center justify-center mb-6">
              <Instagram size={32} />
            </div>
            <h3 className="text-2xl font-royal font-bold mb-2 text-slate-800">Instagram</h3>
            <p className="text-slate-500 mb-6 font-serif">Follow our journey and see the latest drops.</p>
            <a 
              href={INSTAGRAM_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full text-center bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-sm font-bold hover:opacity-90 transition-all shadow-lg shadow-purple-200 uppercase tracking-widest"
            >
              Follow @khushitya_art
            </a>
          </div>
        </div>
        
        <div className="mt-16 text-center animate-on-scroll">
           <h3 className="text-xl font-royal font-bold text-royal-800 mb-4">Visit Us</h3>
           <p className="text-slate-600 font-serif">Khushitya Art Studio<br/>Handcrafted with Love in India</p>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans text-slate-800 bg-stone-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/category/earring" element={<ShopPage filterCategory="earring" />} />
            <Route path="/category/bracelet" element={<ShopPage filterCategory="bracelet" />} />
            <Route path="/category/keychain" element={<ShopPage filterCategory="keychain" />} />
            <Route path="/category/diy_art" element={<ShopPage filterCategory="diy_art" />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </Router>
  );
};

export default App;