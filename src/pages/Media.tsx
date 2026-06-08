import React from 'react';
import { motion } from 'framer-motion';
import { news } from '../data/siteData';
import { Calendar, Tag, ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Media: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full"
    >
      <section className="bg-dark py-36 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_30%_20%,rgba(45,106,79,0.55),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(64,145,108,0.35),transparent_55%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full bg-white/5 backdrop-blur-sm">
              Newsroom
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[1.02]">
              Stories and <span className="text-gradient">updates</span>.
            </h1>
            <p className="text-xl max-w-3xl text-gray-300 font-light leading-relaxed">
              Announcements, coverage, and milestones across the Group—organized for clarity.
            </p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Featured News */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row gap-20 items-center mb-32"
          >
            <div className="lg:w-1/2 overflow-hidden rounded-[3rem] shadow-2xl relative group">
              <img 
                src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800" 
                alt="Featured News" 
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            </div>
            <div className="lg:w-1/2">
              <div className="flex items-center space-x-6 mb-8">
                <span className="px-4 py-1 bg-sanjivani-accent text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full">
                  Featured
                </span>
                <span className="flex items-center text-sm text-gray-400 font-medium">
                  <Calendar size={16} className="mr-2" />
                  March 15, 2026
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-sanjivani-green mb-8 leading-tight tracking-tight">
                Sanjivani Group Launches Next-Gen Digital Farming Platform
              </h2>
              <p className="text-gray-500 mb-10 text-xl leading-relaxed font-light">
                Our latest initiative aims to bridge the gap between technology and traditional farming, providing real-time data to over 50,000 farmers across Maharashtra.
              </p>
              <Link to="/stories" className="btn-primary inline-flex items-center px-10 py-4">
                Read the story <ArrowRight size={18} className="ml-3" />
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all p-10"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                    <Tag size={12} /> {item.category}
                  </div>
                  <div className="flex items-center text-xs text-gray-400 font-bold">
                    <Calendar size={14} className="mr-2" />
                    {item.date}
                  </div>
                </div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{item.title}</div>
                <div className="text-gray-500 mb-8 line-clamp-2 leading-relaxed font-light">
                  {item.excerpt}
                </div>
                <Link to="/stories" className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-2 transition-all">
                  Read more <ArrowRight size={14} className="ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Kit Section */}
      <section className="py-28 bg-sanjivani-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title mx-auto text-center inline-block mb-10"
          >
            Press Kit
          </motion.h2>
          <p className="text-gray-500 mb-16 text-xl leading-relaxed font-light">
            Need high-resolution logos, images, or official company information? Download our official press kit.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-gray-50 flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 bg-sanjivani-light text-sanjivani-green rounded-2xl flex items-center justify-center mb-8 group-hover:bg-sanjivani-green group-hover:text-white transition-colors">
                <Tag size={32} />
              </div>
              <h3 className="text-2xl font-bold text-sanjivani-green mb-4">Logos & Branding</h3>
              <p className="text-gray-400 mb-10 font-light">Download official logos in various formats.</p>
              <button className="text-sanjivani-accent font-bold text-xs uppercase tracking-[0.2em] hover:underline">Download (.zip)</button>
            </motion.div>
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-gray-50 flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 bg-sanjivani-light text-sanjivani-green rounded-2xl flex items-center justify-center mb-8 group-hover:bg-sanjivani-green group-hover:text-white transition-colors">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold text-sanjivani-green mb-4">Company Profile</h3>
              <p className="text-gray-400 mb-10 font-light">Download our latest corporate profile and facts.</p>
              <button className="text-sanjivani-accent font-bold text-xs uppercase tracking-[0.2em] hover:underline">Download (.pdf)</button>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Media;
