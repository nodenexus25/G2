import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Award, Rocket, Users, TrendingUp, Shield, Leaf, Scale, BarChart3 } from 'lucide-react';
import { news, products, sectors } from '../data/siteData';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import founderImage from '../assets/image_group.png';
import heroImage from '../assets/hero.png';

const HERO_SLIDES = [
  {
    id: 'group',
    eyebrow: 'Sanjivani Group',
    title: 'Building for the Next Generation',
    subtitle: 'A diversified group driving rural development and innovation across core sectors.',
    image: heroImage,
    ctaLabel: 'Discover Our Ecosystem',
    ctaHref: '/businesses'
  },
  ...sectors.slice(0, 3).map((s) => ({
    id: s.id,
    eyebrow: 'Our Businesses',
    title: s.title,
    subtitle: s.description,
    image: s.image,
    ctaLabel: 'Explore Sector',
    ctaHref: `/businesses/${s.id}`
  }))
];

const NEWS_CATEGORIES = ['All', ...Array.from(new Set(news.map((n) => n.category)))];

const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeSectorId, setActiveSectorId] = useState(sectors[0]?.id ?? 'agriculture');

  const activeSector = useMemo(() => {
    return sectors.find((s) => s.id === activeSectorId) ?? sectors[0];
  }, [activeSectorId]);

  const activeProducts = useMemo(() => {
    return products.filter((p) => p.sectorId === activeSectorId).slice(0, 6);
  }, [activeSectorId]);

  const [activeNewsCategory, setActiveNewsCategory] = useState<string>(NEWS_CATEGORIES[0] ?? 'All');

  const filteredNews = useMemo(() => {
    if (activeNewsCategory === 'All') return news;
    return news.filter((n) => n.category === activeNewsCategory);
  }, [activeNewsCategory]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full overflow-hidden"
    >
      {/* Hero Section - Corporate Slider */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-dark">
        <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={HERO_SLIDES[activeSlide]?.id}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1.02 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `linear-gradient(rgba(8, 28, 21, 0.72), rgba(8, 28, 21, 0.82)), url('${HERO_SLIDES[activeSlide]?.image ?? heroImage}')`
              }}
            />
          </AnimatePresence>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={HERO_SLIDES[activeSlide]?.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <motion.span 
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.4em] uppercase border border-white/20 rounded-full bg-white/5 backdrop-blur-sm"
              >
                {HERO_SLIDES[activeSlide]?.eyebrow ?? 'Excellence Since 1960'}
              </motion.span>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-6xl md:text-8xl font-black mb-8 leading-[1.05] tracking-tighter"
              >
                {HERO_SLIDES[activeSlide]?.id === 'group' ? (
                  <>
                    Building for the <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-sanjivani-accent to-green-300">
                      Next Generation.
                    </span>
                  </>
                ) : (
                  <>
                    {HERO_SLIDES[activeSlide]?.title}
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-sanjivani-accent to-green-300">
                      Excellence in Action.
                    </span>
                  </>
                )}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-300 font-light leading-relaxed"
              >
                {HERO_SLIDES[activeSlide]?.subtitle}
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="flex flex-col sm:flex-row justify-center gap-6"
              >
                <Link
                  to={HERO_SLIDES[activeSlide]?.ctaHref ?? '/businesses'}
                  className="px-12 py-5 bg-sanjivani-accent text-white font-bold rounded-full hover:bg-white hover:text-sanjivani-green hover:shadow-[0_0_30px_rgba(45,106,79,0.5)] transition-all flex items-center justify-center group"
                >
                  {HERO_SLIDES[activeSlide]?.ctaLabel ?? 'Our Ecosystem'}{' '}
                  <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
                </Link>
                <Link to="/about" className="px-12 py-5 border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/10 backdrop-blur-sm transition-all">
                  The Legacy
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              onClick={() => setActiveSlide(i)}
              className={`h-2 rounded-full transition-all ${activeSlide === i ? 'w-10 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <motion.div 
          style={{ opacity }}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] mb-2 font-bold">Scroll to Explore</span>
          <ChevronDown size={20} />
        </motion.div>
        
        {/* Particle-like elements */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              x: [0, 25, 0],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              delay: 5
            }}
            className="absolute w-2 h-2 bg-sanjivani-accent rounded-full blur-sm"
            style={{
              left: `${i * 10}%`,
              top: `${i * 10}%`
            }}
          />
        ))}
      </section>

      {/* Stats Section - Ultimate Glassmorphism */}
      <section className="relative z-20 py-20 -mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 bg-white/80 backdrop-blur-2xl rounded-[3rem] shadow-[0_32px_64px_rgba(0,0,0,0.1)] border border-white/20"
          >
            {[
              { label: 'Years of Trust', value: '64+', icon: Award },
              { label: 'Core Sectors', value: '12+', icon: Rocket },
              { label: 'Group Members', value: '32k+', icon: Users },
              { label: 'Growth Index', value: '150%', icon: TrendingUp }
            ].map((stat, i) => (
              <div key={i} className={`text-center p-6 ${i !== 0 ? 'md:border-l border-gray-100' : ''}`}>
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 100, delay: i * 0.1 }}
                  className="w-12 h-12 bg-sanjivani-green/5 text-sanjivani-green rounded-2xl flex items-center justify-center mx-auto mb-4"
                >
                  <stat.icon size={24} />
                </motion.div>
                <div className="text-4xl font-black text-sanjivani-green mb-1">{stat.value}</div>
                <div className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-black">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Businesses & Products - Interactive Tabs */}
      <section className="py-36 bg-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-sanjivani-accent/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-[520px] h-[520px] bg-sanjivani-green/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full">
              Businesses & Products
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green tracking-tighter mb-6">
              Built Across Verticals
            </h2>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed">
              Explore our key verticals and the products that power sustainable growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 bg-sanjivani-light rounded-[2.5rem] p-6 border border-gray-100 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-4">Verticals</div>
              <div className="space-y-2">
                {sectors.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSectorId(s.id)}
                    className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between group ${
                      activeSectorId === s.id ? 'bg-white shadow-sm' : 'hover:bg-white/70'
                    }`}
                  >
                    <div>
                      <div className={`text-sm font-black tracking-tight ${activeSectorId === s.id ? 'text-sanjivani-green' : 'text-gray-700'}`}>
                        {s.title}
                      </div>
                      <div className="text-xs text-gray-500 line-clamp-1">{s.description}</div>
                    </div>
                    <ArrowRight size={16} className={`transition-transform ${activeSectorId === s.id ? 'text-sanjivani-accent translate-x-0' : 'text-gray-300 group-hover:translate-x-1'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSectorId}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="rounded-[3rem] overflow-hidden border border-gray-100 shadow-[0_40px_90px_rgba(0,0,0,0.12)] bg-white"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img src={activeSector?.image} alt={activeSector?.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-10">
                      <div className="text-white text-4xl md:text-5xl font-black tracking-tight mb-3">
                        {activeSector?.title}
                      </div>
                      <div className="text-white/85 text-lg font-light max-w-2xl mb-6">
                        {activeSector?.details}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link to={`/businesses/${activeSectorId}`} className="px-8 py-4 bg-white text-sanjivani-green font-black rounded-full hover:shadow-[0_20px_50px_rgba(255,255,255,0.25)] transition-all inline-flex items-center justify-center gap-2">
                          Explore Sector <ArrowRight size={18} />
                        </Link>
                        <Link to="/contact" className="px-8 py-4 bg-white/10 text-white font-black rounded-full border border-white/20 backdrop-blur-md hover:bg-white/15 transition-all inline-flex items-center justify-center">
                          Partner With Us
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="p-10">
                    <div className="flex items-end justify-between gap-6 mb-8">
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-2">Products</div>
                        <div className="text-2xl md:text-3xl font-black text-sanjivani-green tracking-tight">
                          Featured from {activeSector?.title}
                        </div>
                      </div>
                      <Link to="/businesses" className="text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:underline underline-offset-4">
                        View All Businesses
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {activeProducts.map((p) => (
                        <motion.div
                          key={p.id}
                          whileHover={{ y: -8 }}
                          className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all bg-white group"
                        >
                          <div className="h-36 overflow-hidden">
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          </div>
                          <div className="p-5">
                            <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400 mb-2">{p.category}</div>
                            <div className="text-lg font-black text-sanjivani-green mb-2 tracking-tight">{p.name}</div>
                            <div className="text-sm text-gray-500 font-light leading-relaxed line-clamp-2">{p.description}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section - Ultimate Parallax */}
      <section className="py-40 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.2)] aspect-[4/5]">
                <img 
                  src={founderImage} 
                  alt="Founder" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <motion.div 
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-12 -left-12 w-48 h-48 border-[20px] border-sanjivani-accent/5 rounded-full -z-0"
              />
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="absolute -bottom-10 -right-10 bg-sanjivani-green text-white p-10 rounded-[2rem] shadow-2xl z-20 max-w-xs"
              >
                <Shield className="mb-4 text-sanjivani-accent" size={32} />
                <h4 className="text-xl font-bold mb-2">Visionary Leadership</h4>
                <p className="text-sm text-green-100 font-light italic leading-relaxed">
                  "Holistic growth and prosperity for everyone has always been my core philosophy."
                </p>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <span className="inline-block px-4 py-1 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full">The Founder's Legacy</span>
              <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green mb-10 leading-tight tracking-tighter">
                Late Sahakar Maharshi <br />
                <span className="text-sanjivani-accent">Shri Shankarrao Kolhe</span>
              </h2>
              <p className="text-xl text-gray-500 mb-12 leading-relaxed font-light">
                Across the Group, we have always inspired trust, integrity and transparency. We actively encourage our stakeholders to think, evolve and act for a better tomorrow.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="space-y-2">
                  <div className="text-2xl font-black text-sanjivani-green">Integrity</div>
                  <div className="w-12 h-1 bg-sanjivani-accent"></div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-black text-sanjivani-green">Innovation</div>
                  <div className="w-12 h-1 bg-sanjivani-accent"></div>
                </div>
              </div>
              <Link to="/about" className="btn-primary px-12 py-5 font-bold rounded-full inline-block shadow-2xl shadow-green-900/20">Read Full History</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sectors Preview - Ultimate Grid */}
      <section className="py-40 bg-sanjivani-light relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green mb-8 tracking-tighter">Our Core Ecosystem</h2>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed">
              Operating in sectors that define the future. From sustainable agriculture to high-tech digital solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sectors.map((sector, index) => (
              <motion.div 
                key={sector.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -20 }}
                className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-[0_40px_80px_rgba(0,0,0,0.15)] transition-all duration-500"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={sector.image} 
                    alt={sector.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sanjivani-green to-transparent opacity-60"></div>
                  <div className="absolute top-6 right-6">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                      <ArrowRight size={16} className="-rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                    </div>
                  </div>
                </div>
                <div className="p-10 relative">
                  <Link to={`/businesses/${sector.id}`}>
                    <h3 className="text-2xl font-black text-sanjivani-green mb-4 group-hover:text-sanjivani-accent transition-colors">{sector.title}</h3>
                  </Link>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3 font-light">
                    {sector.description}
                  </p>
                  <Link 
                    to={`/businesses/${sector.id}`} 
                    className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-sanjivani-accent group-hover:gap-2 transition-all"
                  >
                    Explore Sector <ChevronDown size={12} className="-rotate-90" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase - Animated Carousel + Mosaic */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black text-sanjivani-green mb-6 tracking-tighter">
              Product Showcase
            </h2>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed">
              A glimpse of our diversified products across sectors — crafted with quality and innovation.
            </p>
          </motion.div>

          {/* Infinite Carousel */}
          <div className="relative mb-20">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
            <div className="overflow-hidden">
              <motion.div
                initial={{ x: 0 }}
                animate={{ x: ['0%', '-100%'] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="flex gap-6"
              >
                {[...products, ...products].map((p, i) => (
                  <div 
                    key={`${p.id}-${i}`}
                    className="min-w-[280px] rounded-2xl overflow-hidden shadow-md bg-white border border-gray-100"
                  >
                    <div className="h-40 overflow-hidden">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <div className="text-sm font-black text-sanjivani-accent uppercase tracking-[0.25em] mb-1">
                        {p.category}
                      </div>
                      <div className="text-sm font-black text-sanjivani-green tracking-tight mb-1">{p.name}</div>
                      <div className="text-xs text-gray-500 line-clamp-2">{p.description}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Mosaic Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.slice(0, 9).map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="relative rounded-[2rem] overflow-hidden shadow-xl group"
              >
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-white text-[10px] uppercase tracking-[0.35em] font-black mb-2">{p.category}</div>
                  <div className="text-white text-2xl font-black tracking-tight">{p.name}</div>
                  <div className="text-white/80 text-sm line-clamp-2">{p.description}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-36 bg-sanjivani-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-14"
          >
            <div>
              <span className="inline-block px-4 py-1 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full">
                Media
              </span>
              <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green tracking-tighter mb-4">
                Stories & Updates
              </h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                News, milestones, and initiatives across the Group.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {NEWS_CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveNewsCategory(c)}
                  className={`px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.25em] transition-all ${
                    activeNewsCategory === c ? 'bg-sanjivani-green text-white shadow-sm' : 'bg-white text-gray-500 hover:text-sanjivani-green'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredNews.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -10 }}
                className="rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all p-10"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">{item.category}</div>
                  <div className="text-xs text-gray-400 font-bold">{item.date}</div>
                </div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{item.title}</div>
                <div className="text-gray-500 font-light leading-relaxed mb-8">{item.excerpt}</div>
                <Link to="/newsroom" className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-36 bg-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-sanjivani-accent/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-[520px] h-[520px] bg-sanjivani-green/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 mb-14"
          >
            <div>
              <span className="inline-block px-4 py-1 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full">
                Responsible Growth
              </span>
              <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green tracking-tighter mb-6">
                Performance with Principles
              </h2>
              <p className="text-xl text-gray-500 max-w-3xl font-light leading-relaxed">
                We build durable businesses by integrating sustainability, governance, and disciplined value creation.
              </p>
            </div>
            <Link to="/businesses" className="btn-secondary px-10 py-4">
              Explore businesses <ArrowRight size={18} className="inline-block ml-3" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Sustainability',
                description: 'Environmental efficiency and community programs designed for long-term outcomes.',
                href: '/sustainability',
                icon: Leaf
              },
              {
                title: 'Governance',
                description: 'Clear policies, accountability, and risk discipline that scales trust.',
                href: '/governance',
                icon: Scale
              },
              {
                title: 'Investors',
                description: 'A portfolio approach focused on resilience, performance, and transparency.',
                href: '/investors',
                icon: BarChart3
              }
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -10 }}
                className="rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all p-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-sanjivani-light text-sanjivani-green flex items-center justify-center mb-7">
                  <card.icon size={28} />
                </div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{card.title}</div>
                <div className="text-gray-500 font-light leading-relaxed mb-8">{card.description}</div>
                <Link to={card.href} className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-2 transition-all">
                  Learn more <ArrowRight size={14} className="ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultimate CTA Section */}
      <section className="py-40 bg-dark relative overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sanjivani-accent rounded-full blur-[150px] -z-0"
        />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter">
              Join the <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-sanjivani-accent">
                Sanjivani Future.
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-16 font-light leading-relaxed">
              We are constantly evolving, innovating, and expanding. <br /> 
              Be a part of a legacy that builds for the next generation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <Link to="/contact" className="px-14 py-6 bg-white text-sanjivani-green font-black rounded-full hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.3)] transition-all">
                Partner With Us
              </Link>
              <Link to="/newsroom" className="px-14 py-6 border-2 border-white/20 text-white font-black rounded-full hover:bg-white/10 transition-all">
                Latest Updates
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
