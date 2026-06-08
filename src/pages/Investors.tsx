import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, FileText, Landmark, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Investors: React.FC = () => {
  const highlights = [
    { label: 'Diversified portfolio', value: 'Multiple resilient verticals with disciplined capital allocation.', icon: Landmark },
    { label: 'Governance & risk', value: 'Controls, audits, and compliance programs across businesses.', icon: ShieldCheck },
    { label: 'Performance focus', value: 'Operational excellence backed by continuous improvement culture.', icon: BarChart3 }
  ];

  const resources = [
    { title: 'Corporate overview', description: 'Group profile, structure, and strategic priorities.', icon: FileText },
    { title: 'Financial snapshots', description: 'Key metrics and business-level highlights (illustrative).', icon: BarChart3 },
    { title: 'Governance', description: 'Policies, reporting cadence, and risk management approach.', icon: ShieldCheck }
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
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_30%,rgba(45,106,79,0.55),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.18),transparent_55%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full bg-white/5 backdrop-blur-sm">
              Investors
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[1.02]">
              Built for <span className="text-gradient">resilience</span>.
            </h1>
            <p className="text-xl max-w-3xl text-gray-300 font-light leading-relaxed">
              Investor information on this site is presented for demonstration purposes. Replace metrics, documents, and disclosures with your verified materials.
            </p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all bg-white p-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-sanjivani-light text-sanjivani-green flex items-center justify-center mb-7">
                  <h.icon size={28} />
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400 mb-3">{h.label}</div>
                <div className="text-xl font-black text-sanjivani-green tracking-tight">{h.value}</div>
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
              <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green tracking-tighter mb-6">Resources</h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                Plug in your verified investor documents, updates, and regulatory disclosures.
              </p>
            </div>
            <Link to="/contact" className="btn-primary px-10 py-4">
              Contact IR <ArrowRight size={18} className="inline-block ml-3" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {resources.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all p-10"
              >
                <div className="w-14 h-14 rounded-2xl bg-sanjivani-green/5 text-sanjivani-accent flex items-center justify-center mb-7">
                  <r.icon size={24} />
                </div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{r.title}</div>
                <div className="text-gray-500 font-light leading-relaxed mb-7">{r.description}</div>
                <Link to="/contact" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-3 transition-all">
                  Request details <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[3rem] overflow-hidden border border-gray-100 shadow-[0_40px_90px_rgba(0,0,0,0.12)] bg-white">
            <div className="p-12 md:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-4">Aligned</div>
                <div className="text-4xl md:text-5xl font-black text-sanjivani-green tracking-tight mb-5">Business + Responsibility</div>
                <div className="text-gray-500 font-light leading-relaxed max-w-2xl">
                  Long-term value depends on durable operations and responsible impact—see how sustainability and governance integrate into our operating model.
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/sustainability" className="btn-secondary px-10 py-4">
                  Sustainability <ArrowRight size={18} className="inline-block ml-3" />
                </Link>
                <Link to="/governance" className="btn-primary px-10 py-4">
                  Governance <ArrowRight size={18} className="inline-block ml-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Investors;
