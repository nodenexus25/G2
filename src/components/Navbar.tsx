import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe, LayoutGrid, Search, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, sectors } from '../data/siteData';

const NAV_LINKS = [
  { name: 'About', path: '/about' },
  { name: 'Sustainability', path: '/sustainability' },
  { name: 'Innovation', path: '/innovation' },
  { name: 'Newsroom', path: '/newsroom' },
  { name: 'Investors', path: '/investors' },
  { name: 'Careers', path: '/careers' },
  { name: 'Stories', path: '/stories' },
  { name: 'Contact', path: '/contact' }
];

const buildSearchResults = (query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const pages = [
    { id: 'page-/', title: 'Home', meta: 'Page', href: '/' },
    ...NAV_LINKS.map((l) => ({
      id: `page-${l.path}`,
      title: l.name,
      meta: 'Page',
      href: l.path
    }))
  ];

  const sectorResults = sectors.map((s) => ({
    id: `sector-${s.id}`,
    title: s.title,
    meta: 'Sector',
    href: `/businesses/${s.id}`
  }));

  const productResults = products.map((p) => ({
    id: `product-${p.id}`,
    title: p.name,
    meta: p.category,
    href: `/businesses/${p.sectorId}`
  }));

  return [...pages, ...sectorResults, ...productResults]
    .filter((r) => `${r.title} ${r.meta}`.toLowerCase().includes(q))
    .slice(0, 10);
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSectors, setShowSectors] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const isBusinessesActive = location.pathname.startsWith('/businesses') || location.pathname.startsWith('/sectors');

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setSearchQuery('');
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const searchResults = buildSearchResults(searchQuery);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.05)] py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <motion.div 
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="w-12 h-12 bg-sanjivani-green rounded-2xl flex items-center justify-center shadow-lg shadow-green-900/20"
              >
                <span className="text-white font-black text-2xl italic">S</span>
              </motion.div>
              <div className="flex flex-col">
                <span className={`font-black text-2xl leading-tight tracking-tighter transition-colors duration-300 ${isScrolled ? 'text-sanjivani-green' : 'text-white'}`}>SANJIVANI</span>
                <span className={`text-[8px] tracking-[0.4em] uppercase font-black transition-colors duration-300 ${isScrolled ? 'text-gray-400' : 'text-white/60'}`}>Group</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 rounded-full hover:bg-sanjivani-accent/10 relative group ${
                  location.pathname === link.path
                    ? 'text-sanjivani-accent'
                    : isScrolled ? 'text-gray-500 hover:text-sanjivani-accent' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.span 
                    layoutId="navUnderline"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-sanjivani-accent rounded-full"
                  />
                )}
              </Link>
            ))}
            
            <div className="relative ml-4">
              <button
                onMouseEnter={() => setShowSectors(true)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-black text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  isBusinessesActive
                    ? 'bg-sanjivani-accent text-white shadow-lg'
                    : isScrolled
                      ? 'bg-sanjivani-green text-white shadow-lg'
                      : 'bg-white/10 text-white backdrop-blur-md border border-white/20'
                }`}
              >
                <LayoutGrid size={14} />
                Businesses
                <ChevronDown size={12} className={`transition-transform duration-300 ${showSectors ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showSectors && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    onMouseLeave={() => setShowSectors(false)}
                    className="absolute top-full right-0 mt-4 w-[600px] bg-white rounded-[2.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.15)] border border-gray-100 p-8 grid grid-cols-2 gap-4 overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sanjivani-accent/5 rounded-full -mr-16 -mt-16 blur-2xl" />
                    {sectors.map((sector) => (
                      <Link
                        key={sector.id}
                        to={`/businesses/${sector.id}`}
                        onClick={() => setShowSectors(false)}
                        className="flex items-center gap-4 p-4 rounded-2xl hover:bg-sanjivani-light transition-all group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-sanjivani-accent/10 flex items-center justify-center text-sanjivani-accent group-hover:bg-sanjivani-accent group-hover:text-white transition-all">
                          <Globe size={18} />
                        </div>
                        <div>
                          <div className="text-xs font-black text-sanjivani-green uppercase tracking-widest">{sector.title}</div>
                          <div className="text-[10px] text-gray-400 line-clamp-1">{sector.description}</div>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setIsSearchOpen(true)}
              className={`ml-3 flex items-center gap-3 px-5 py-2.5 rounded-full font-black text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                isScrolled ? 'bg-sanjivani-light text-sanjivani-green hover:bg-white border border-gray-100' : 'bg-white/10 text-white backdrop-blur-md border border-white/20 hover:bg-white/15'
              }`}
            >
              <Search size={14} />
              Search
              <span className={`hidden xl:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-black tracking-wide border ${
                isScrolled ? 'border-gray-200 text-gray-400' : 'border-white/20 text-white/60'
              }`}>
                Ctrl K
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-3 rounded-2xl transition-colors ${isScrolled ? 'text-sanjivani-green hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Ultimate Version */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[110] flex flex-col p-8 lg:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="font-black text-2xl tracking-tighter text-sanjivani-green italic underline decoration-sanjivani-accent underline-offset-8">SANJIVANI</div>
              <button onClick={() => setIsOpen(false)} className="p-3 bg-sanjivani-light rounded-2xl text-sanjivani-green">
                <X size={28} />
              </button>
            </div>
            
            <div className="space-y-4 flex-grow overflow-y-auto pr-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-4xl font-black text-sanjivani-green hover:text-sanjivani-accent transition-colors tracking-tighter"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-gray-100 my-8" />
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-6">Businesses</div>
              <div className="grid grid-cols-1 gap-4">
                {sectors.map((sector) => (
                  <Link
                    key={sector.id}
                    to={`/businesses/${sector.id}`}
                    className="flex items-center gap-4 text-sm font-bold text-gray-500 hover:text-sanjivani-green"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="w-2 h-2 rounded-full bg-sanjivani-accent" />
                    {sector.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-8">
              <Link
                to="/careers"
                className="w-full btn-primary py-6 rounded-[2rem] text-lg font-black shadow-2xl shadow-green-900/20 uppercase tracking-widest inline-flex items-center justify-center"
                onClick={() => setIsOpen(false)}
              >
                Explore Careers
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm"
            onClick={closeSearch}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 250, damping: 26 }}
              className="absolute top-24 left-1/2 -translate-x-1/2 w-[min(900px,calc(100%-2rem))] rounded-[2.5rem] bg-white border border-gray-100 shadow-[0_60px_140px_rgba(0,0,0,0.25)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-sanjivani-light text-sanjivani-green flex items-center justify-center">
                      <Search size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-black text-sanjivani-green tracking-tight">Search</div>
                      <div className="text-xs text-gray-400 font-bold">Pages, sectors, and products</div>
                    </div>
                  </div>
                  <button
                    onClick={closeSearch}
                    className="p-3 rounded-2xl bg-sanjivani-light text-sanjivani-green hover:bg-gray-100 transition-colors"
                    aria-label="Close search"
                  >
                    <X size={18} />
                  </button>
                </div>

                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Type to search…"
                  className="w-full rounded-2xl border border-gray-200 px-5 py-4 text-base font-bold text-sanjivani-green placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-sanjivani-accent/10"
                />

                <div className="mt-6">
                  {searchQuery.trim() && searchResults.length === 0 && (
                    <div className="text-sm text-gray-500 font-bold px-1">No results found.</div>
                  )}

                  {searchResults.length > 0 && (
                    <div className="divide-y divide-gray-100 rounded-2xl border border-gray-100 overflow-hidden">
                      {searchResults.map((r) => (
                        <Link
                          key={r.id}
                          to={r.href}
                          onClick={closeSearch}
                          className="flex items-center justify-between gap-6 px-6 py-5 hover:bg-sanjivani-light transition-colors group"
                        >
                          <div>
                            <div className="text-sm font-black text-sanjivani-green tracking-tight">{r.title}</div>
                            <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400">{r.meta}</div>
                          </div>
                          <ArrowRight size={18} className="text-sanjivani-accent transition-transform group-hover:translate-x-1" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
