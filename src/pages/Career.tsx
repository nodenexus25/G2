import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, GraduationCap, HeartHandshake, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Career: React.FC = () => {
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
              Careers
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[1.02]">
              Grow with <span className="text-gradient">purpose</span>.
            </h1>
            <p className="text-xl max-w-3xl text-gray-300 font-light leading-relaxed">
              Build a career across a diversified group—where learning, impact, and operational excellence move together.
            </p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'Meaningful work', description: 'Solve real problems across businesses that touch everyday lives.', icon: HeartHandshake },
              { title: 'Learning culture', description: 'Structured learning and mentoring to grow skills and leadership.', icon: GraduationCap },
              { title: 'Opportunity at scale', description: 'Roles across functions, locations, and business units.', icon: Sparkles }
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all bg-white p-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-sanjivani-light text-sanjivani-green flex items-center justify-center mb-7">
                  <c.icon size={28} />
                </div>
                <h2 className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{c.title}</h2>
                <p className="text-gray-500 font-light leading-relaxed">{c.description}</p>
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
              <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green tracking-tighter mb-6">Open Roles</h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                These roles are placeholders. Replace with your real hiring data and application flow.
              </p>
            </div>
            <Link to="/contact" className="btn-primary px-10 py-4">
              Share your profile <ArrowRight size={18} className="inline-block ml-3" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {[
              { title: 'Operations Excellence Associate', location: 'Maharashtra, IN', type: 'Full-time', team: 'Operations' },
              { title: 'Digital Product Analyst', location: 'Hybrid', type: 'Full-time', team: 'Innovation' },
              { title: 'Quality & Compliance Specialist', location: 'On-site', type: 'Full-time', team: 'Governance' },
              { title: 'Community Program Coordinator', location: 'Field', type: 'Contract', team: 'Sustainability' }
            ].map((role) => (
              <div key={role.title} className="rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all p-10">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-3">{role.title}</div>
                    <div className="flex flex-wrap gap-3 text-xs font-black uppercase tracking-[0.25em] text-gray-400">
                      <span className="inline-flex items-center gap-2"><Briefcase size={14} /> {role.type}</span>
                      <span className="inline-flex items-center gap-2"><MapPin size={14} /> {role.location}</span>
                      <span className="inline-flex items-center gap-2"><ArrowRight size={14} /> {role.team}</span>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="px-6 py-3 rounded-full bg-sanjivani-green text-white font-black uppercase tracking-widest text-[11px] hover:bg-sanjivani-accent transition-all inline-flex items-center"
                  >
                    Apply <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[3rem] bg-dark text-white overflow-hidden border border-white/10">
            <div className="p-12 md:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60 mb-4">Hiring Process</div>
                <div className="text-4xl md:text-5xl font-black tracking-tight mb-5">Clear, respectful, fast</div>
                <div className="text-gray-300 font-light leading-relaxed max-w-2xl">
                  Screening, conversation, practical assessment where relevant, and an offer—kept transparent at every step.
                </div>
              </div>
              <Link to="/contact" className="px-12 py-5 bg-white text-sanjivani-green font-black rounded-full hover:shadow-[0_30px_70px_rgba(255,255,255,0.18)] transition-all inline-flex items-center justify-center">
                Talk to recruiting <ArrowRight size={18} className="ml-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Career;
