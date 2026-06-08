import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Users, ShieldCheck, ArrowRight, Droplets, Recycle, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sustainability: React.FC = () => {
  const pillars = [
    {
      title: 'Planet',
      description: 'Lowering footprint through efficiency, renewables, and circular processes across operations.',
      icon: Leaf
    },
    {
      title: 'People',
      description: 'Strengthening livelihoods, health, and education with long-term community partnerships.',
      icon: Users
    },
    {
      title: 'Principles',
      description: 'Strong governance, safe workplaces, and transparent reporting to build trust at scale.',
      icon: ShieldCheck
    }
  ];

  const focusAreas = [
    { title: 'Water stewardship', description: 'Measurement, conservation, and watershed support in priority regions.', icon: Droplets },
    { title: 'Resource circularity', description: 'Waste reduction and by-product reuse to improve material efficiency.', icon: Recycle },
    { title: 'Community programs', description: 'Skilling, education, and primary healthcare initiatives with measurable outcomes.', icon: HeartHandshake }
  ];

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
              Sustainability
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[1.02]">
              Building Progress <br />
              <span className="text-gradient">Responsibly.</span>
            </h1>
            <p className="text-xl max-w-3xl text-gray-300 font-light leading-relaxed">
              We focus on outcomes—lower environmental impact, stronger communities, and governance practices that earn trust.
            </p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all bg-white p-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-sanjivani-light text-sanjivani-green flex items-center justify-center mb-7">
                  <p.icon size={28} />
                </div>
                <h2 className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{p.title}</h2>
                <p className="text-gray-500 font-light leading-relaxed">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-sanjivani-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 mb-14"
          >
            <div>
              <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green tracking-tighter mb-6">Focus Areas</h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                Practical initiatives that scale across businesses—prioritizing measurable improvement and local relevance.
              </p>
            </div>
            <Link to="/contact" className="btn-secondary px-10 py-4">
              Partner with us <ArrowRight size={18} className="inline-block ml-3" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {focusAreas.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all p-10"
              >
                <div className="w-14 h-14 rounded-2xl bg-sanjivani-green/5 text-sanjivani-accent flex items-center justify-center mb-7">
                  <a.icon size={24} />
                </div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{a.title}</div>
                <div className="text-gray-500 font-light leading-relaxed">{a.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[3rem] overflow-hidden border border-gray-100 shadow-[0_40px_90px_rgba(0,0,0,0.12)] bg-white">
            <div className="p-12 md:p-16">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-4">Reporting</div>
                  <div className="text-4xl md:text-5xl font-black text-sanjivani-green tracking-tight mb-5">Transparency by Design</div>
                  <div className="text-gray-500 font-light leading-relaxed max-w-2xl">
                    We structure reporting around governance, safety, environmental performance, and community outcomes—so stakeholders can evaluate progress clearly.
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6 w-full lg:w-[420px]">
                  {[
                    { label: 'Safety', value: 'Zero harm mindset' },
                    { label: 'Energy', value: 'Efficiency first' },
                    { label: 'Water', value: 'Reuse & restore' },
                    { label: 'Community', value: 'Long-term programs' }
                  ].map((m) => (
                    <div key={m.label} className="rounded-2xl bg-sanjivani-light p-6 border border-gray-100">
                      <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400 mb-2">{m.label}</div>
                      <div className="text-sm font-black text-sanjivani-green tracking-tight">{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-12 flex flex-col sm:flex-row gap-5">
                <Link to="/governance" className="btn-primary px-10 py-4">
                  Governance <ArrowRight size={18} className="inline-block ml-3" />
                </Link>
                <Link to="/newsroom" className="btn-secondary px-10 py-4">
                  Latest updates <ArrowRight size={18} className="inline-block ml-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Sustainability;
