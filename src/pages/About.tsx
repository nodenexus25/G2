import React from 'react';
import { motion } from 'framer-motion';
import { History, Target, Users, Award } from 'lucide-react';
import { products } from '../data/siteData';

const About: React.FC = () => {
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
              About
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[1.02]">
              A legacy of <br />
              <span className="text-gradient">responsible growth</span>.
            </h1>
            <p className="text-xl max-w-3xl text-gray-300 font-light leading-relaxed">
              We build businesses with long horizons—rooted in operational discipline, community partnerships, and a commitment to trust.
            </p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* History Section */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="section-title">A Journey of 60 Years</h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg font-light">
                Sahakar Maharshi Shankarrao Kolhe Sahakari Sakhar Karkhana Ltd. (Formerly the Sanjivani (Takli) S.S.K. Ltd.) is a highly reputed, well-managed co-operative sugar factory with diversified interests.
              </p>
              <p className="text-gray-600 mb-10 leading-relaxed font-light">
                Registered under the Society’s Registration Act, 1960, we have grown from a local sugar mill into a conglomerate with presence in Sugar, Liquor, Ethanol, Chemicals, Energy, Solvents, and Bulk drugs.
              </p>
              <div className="grid grid-cols-2 gap-10">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="flex items-start space-x-4 p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="p-3 bg-white text-sanjivani-green rounded-xl shadow-sm">
                    <History size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sanjivani-green text-xl">1960</h4>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Registration</p>
                  </div>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="flex items-start space-x-4 p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="p-3 bg-white text-sanjivani-green rounded-xl shadow-sm">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sanjivani-green text-xl">32,000+</h4>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Members</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800" 
                  alt="Factory" 
                  className="rounded-[3rem] shadow-2xl relative z-10"
                />
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-sanjivani-accent/10 rounded-full -z-0"></div>
                <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-sanjivani-green/5 rounded-[3rem] -z-0"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-28 bg-sanjivani-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title text-center mx-auto mb-16"
          >
            Our Products Gallery
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 12).map((p, i) => (
              <motion.div
                key={`gallery-${p.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all bg-white"
              >
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
                  <div className="text-white text-[10px] uppercase tracking-[0.35em] font-black mb-2">{p.category}</div>
                  <div className="text-white text-xl font-bold">{p.name}</div>
                  <div className="text-white/80 text-sm line-clamp-2">{p.description}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title mx-auto text-center inline-block mb-20"
          >
            Our Core Values
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Target, title: 'Innovation', desc: 'We find innovative ways and products that take us on the path of progress.' },
              { icon: Users, title: 'Prosperity', desc: 'Holistic growth and prosperity for everyone is our core philosophy.' },
              { icon: Award, title: 'Integrity', desc: 'We inspire trust, integrity and transparency in all our business dealings.' }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-white p-12 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-20 h-20 bg-sanjivani-light text-sanjivani-green rounded-2xl flex items-center justify-center mx-auto mb-10 group-hover:bg-sanjivani-green group-hover:text-white transition-colors duration-300">
                  <value.icon size={36} />
                </div>
                <h3 className="text-2xl font-bold text-sanjivani-green mb-6">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed font-light">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;
