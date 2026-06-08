import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { news } from '../data/siteData';

const Blogs: React.FC = () => {
  const stories = useMemo(() => {
    const extra = [
      { id: 101, title: 'Designing safer operations with better systems', date: 'April 01, 2026', excerpt: 'How we improve safety outcomes through process discipline and training.', category: 'Governance' },
      { id: 102, title: 'Growing community impact with measurable programs', date: 'March 28, 2026', excerpt: 'A practical framework for community initiatives that scale and sustain.', category: 'Sustainability' },
      { id: 103, title: 'Innovation that simplifies everyday work', date: 'March 20, 2026', excerpt: 'Modern tools and platforms that reduce friction across teams and partners.', category: 'Innovation' }
    ];

    return [...news, ...extra].map((s) => ({
      id: String(s.id),
      title: s.title,
      date: s.date,
      excerpt: s.excerpt,
      category: s.category
    }));
  }, []);

  const categories = useMemo(() => ['All', ...Array.from(new Set(stories.map((s) => s.category)))], [stories]);
  const [activeCategory, setActiveCategory] = useState(categories[0] ?? 'All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return stories;
    return stories.filter((s) => s.category === activeCategory);
  }, [activeCategory, stories]);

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
              Stories
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[1.02]">
              Updates that <span className="text-gradient">matter</span>.
            </h1>
            <p className="text-xl max-w-3xl text-gray-300 font-light leading-relaxed">
              Perspectives, milestones, and initiatives across the Group—written to share progress, not hype.
            </p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 mb-14"
          >
            <div>
              <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green tracking-tighter mb-6">Browse</h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                Filter stories by theme—innovation, sustainability, business, and governance.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveCategory(c)}
                  className={`px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.25em] transition-all ${
                    activeCategory === c ? 'bg-sanjivani-green text-white shadow-sm' : 'bg-sanjivani-light text-gray-500 hover:text-sanjivani-green'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -10 }}
                className="rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all p-10"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                    <Tag size={12} /> {s.category}
                  </div>
                  <div className="flex items-center text-xs text-gray-400 font-bold">
                    <Calendar size={14} className="mr-2" />
                    {s.date}
                  </div>
                </div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{s.title}</div>
                <div className="text-gray-500 font-light leading-relaxed mb-8">{s.excerpt}</div>
                <Link to="/newsroom" className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-2 transition-all">
                  Related updates <ArrowRight size={14} className="ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Blogs;
