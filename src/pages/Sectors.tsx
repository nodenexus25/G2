import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { sectors } from '../data/siteData';
import { ArrowRight, Activity, Zap, Shield, Globe } from 'lucide-react';


const Sectors: React.FC = () => {
  const { hash } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full relative"
    >
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-sanjivani-accent origin-left z-[60]" style={{ scaleX }} />

      {/* Ultimate Page Header */}
      <section className="bg-dark py-40 text-white relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full bg-white/5 backdrop-blur-sm">Our Ecosystem</span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">
              Defining the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-sanjivani-accent">Future of Industry.</span>
            </h1>
            <p className="text-xl max-w-2xl text-gray-400 font-light leading-relaxed">
              From sustainable agriculture to cutting-edge information technology, we are building a diversified portfolio that drives national progress.
            </p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Sectors Grid - Ultimate Layout */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-60">
            {sectors.map((sector, index) => (
              <motion.div 
                key={sector.id} 
                id={sector.id}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-24 items-center`}
              >
                <div className="lg:w-1/2 relative group">
                  <motion.div 
                    whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative z-10"
                  >
                    <img 
                      src={sector.image} 
                      alt={sector.title} 
                      className="rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.1)] w-full h-[600px] object-cover"
                    />
                    <div className="absolute inset-0 rounded-[4rem] bg-gradient-to-tr from-sanjivani-green/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </motion.div>
                  <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-sanjivani-accent/5 rounded-full -z-0 blur-3xl group-hover:bg-sanjivani-accent/10 transition-colors duration-500"></div>
                  <div className="absolute -top-10 -left-10 w-40 h-40 border-[2px] border-sanjivani-accent/10 rounded-full -z-0"></div>
                </div>

                <div className="lg:w-1/2">
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-1 bg-sanjivani-accent"></div>
                      <span className="text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent">Sector {index + 1}</span>
                    </div>
                    <Link to={`/businesses/${sector.id}`}>
                      <h3 className="text-5xl md:text-7xl font-black text-sanjivani-green mb-10 leading-tight tracking-tighter hover:text-sanjivani-accent transition-colors">
                        {sector.title}
                      </h3>
                    </Link>
                    <p className="text-2xl text-gray-600 mb-8 leading-relaxed font-light">
                      {sector.description}
                    </p>
                    <p className="text-lg text-gray-400 mb-12 leading-relaxed font-light">
                      {sector.details}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-8 mb-12">
                      {[
                        { icon: Activity, label: 'High Growth' },
                        { icon: Zap, label: 'Innovative' },
                        { icon: Shield, label: 'Certified' },
                        { icon: Globe, label: 'Global Scale' }
                      ].map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-sanjivani-light flex items-center justify-center text-sanjivani-accent">
                            <feature.icon size={16} />
                          </div>
                          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{feature.label}</span>
                        </div>
                      ))}
                    </div>

                    <Link 
                      to={`/businesses/${sector.id}`}
                      className="inline-flex items-center px-12 py-5 bg-sanjivani-green text-white rounded-full font-black shadow-2xl shadow-green-900/20 group hover:bg-sanjivani-accent transition-all"
                    >
                      Deep Dive <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultimate Stats Section */}
      <section className="py-40 bg-sanjivani-green relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-20 tracking-tighter">Impact Across Verticals</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: 'Market Cap', value: '$2.4B' },
              { label: 'Global Presence', value: '40+' },
              { label: 'Research Centers', value: '12+' },
              { label: 'Employees', value: '15k+' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2.5rem] bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <div className="text-5xl font-black text-white mb-2">{stat.value}</div>
                <div className="text-[10px] text-green-300 uppercase tracking-[0.3em] font-black">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border-[1px] border-white/5 rounded-full"
        />
      </section>
    </motion.div>
  );
};

export default Sectors;
