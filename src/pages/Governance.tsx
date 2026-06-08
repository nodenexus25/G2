import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Scale, Users, ClipboardCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Governance: React.FC = () => {
  const principles = [
    { title: 'Integrity', description: 'Clear policies, responsible conduct, and strong internal controls.', icon: Shield },
    { title: 'Accountability', description: 'Defined ownership, governance cadence, and measurable outcomes.', icon: ClipboardCheck },
    { title: 'Fairness', description: 'Balanced stakeholder decisions with transparent processes.', icon: Scale },
    { title: 'Leadership', description: 'Capability-building and succession planning across the Group.', icon: Users }
  ];

  const disclosures = [
    { label: 'Policies', value: 'Code of conduct, anti-bribery, and whistleblowing channels' },
    { label: 'Risk', value: 'Periodic review, audit programs, and mitigation tracking' },
    { label: 'Compliance', value: 'Regulatory alignment and training across functions' },
    { label: 'Ethics', value: 'Speak-up culture and non-retaliation commitment' }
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
              Governance
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[1.02]">
              Trust, <span className="text-gradient">built in</span>.
            </h1>
            <p className="text-xl max-w-3xl text-gray-300 font-light leading-relaxed">
              Governance is how we scale responsibly—through clear principles, disciplined decision-making, and transparent accountability.
            </p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {principles.map((p, i) => (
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
              <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green tracking-tighter mb-6">How We Operate</h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                A consistent governance model across businesses, designed to enable speed with control.
              </p>
            </div>
            <div className="flex gap-4">
              <Link to="/investors" className="btn-secondary px-10 py-4">
                Investor relations <ArrowRight size={18} className="inline-block ml-3" />
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {disclosures.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all p-10"
              >
                <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400 mb-3">{d.label}</div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{d.value}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 rounded-[3rem] bg-dark text-white overflow-hidden border border-white/10">
            <div className="p-12 md:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60 mb-4">Speak Up</div>
                <div className="text-4xl md:text-5xl font-black tracking-tight mb-5">Raise concerns safely</div>
                <div className="text-gray-300 font-light leading-relaxed max-w-2xl">
                  A healthy organization invites feedback. We support confidential reporting and protect against retaliation.
                </div>
              </div>
              <Link to="/contact" className="px-12 py-5 bg-white text-sanjivani-green font-black rounded-full hover:shadow-[0_30px_70px_rgba(255,255,255,0.18)] transition-all inline-flex items-center justify-center">
                Contact compliance <ArrowRight size={18} className="ml-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Governance;
