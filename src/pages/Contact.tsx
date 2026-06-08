import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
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
              Contact
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[1.02]">
              Let’s build <br />
              <span className="text-gradient">together</span>.
            </h1>
            <p className="text-xl max-w-3xl text-gray-300 font-light leading-relaxed">
              Reach out for partnerships, media queries, or general information. We’ll route your message to the right team.
            </p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Main Content */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-24 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="section-title mb-16">Get In Touch</h2>
              <div className="space-y-12">
                {[
                  { icon: MapPin, title: 'Our Office', content: 'Sahajanandnagar, P.O Shingnapur Tal. Kopargaon, Dist. Ahmednagar, Maharashtra - 423601' },
                  { icon: Phone, title: 'Phone', content: 'General: +91 2423 222 368\nFax: +91 2423 222 369' },
                  { icon: Mail, title: 'Email', content: 'General: info@sanjivanigroup.org.in\nSupport: help@sanjivanigroup.org.in' }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start space-x-8 group"
                  >
                    <div className="p-5 bg-sanjivani-light text-sanjivani-green rounded-[1.5rem] shadow-sm group-hover:bg-sanjivani-green group-hover:text-white transition-colors duration-300">
                      <item.icon size={32} />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-sanjivani-green mb-3">{item.title}</h4>
                      <p className="text-gray-500 leading-relaxed font-light text-lg whitespace-pre-line">
                        {item.content}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-20 pt-20 border-t border-gray-100">
                <h4 className="text-xl font-bold text-sanjivani-green mb-10 uppercase tracking-[0.2em]">Follow Us</h4>
                <div className="flex space-x-6">
                  {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                    <motion.a 
                      key={i}
                      href="#" 
                      whileHover={{ y: -5, scale: 1.1 }}
                      className="p-5 bg-sanjivani-light text-sanjivani-green rounded-2xl hover:bg-sanjivani-green hover:text-white transition-all duration-300 shadow-sm"
                    >
                      <Icon size={24} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 w-full bg-sanjivani-light p-16 rounded-[3rem] shadow-2xl border border-gray-100"
            >
              <h3 className="text-3xl font-bold text-sanjivani-green mb-10">Send Us a Message</h3>
              <form className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full px-8 py-5 bg-white rounded-2xl shadow-sm border border-transparent focus:border-sanjivani-accent focus:ring-4 focus:ring-sanjivani-accent/10 focus:outline-none transition-all font-light" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full px-8 py-5 bg-white rounded-2xl shadow-sm border border-transparent focus:border-sanjivani-accent focus:ring-4 focus:ring-sanjivani-accent/10 focus:outline-none transition-all font-light" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Subject</label>
                  <input type="text" placeholder="Regarding..." className="w-full px-8 py-5 bg-white rounded-2xl shadow-sm border border-transparent focus:border-sanjivani-accent focus:ring-4 focus:ring-sanjivani-accent/10 focus:outline-none transition-all font-light" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Your Message</label>
                  <textarea placeholder="Write your message here..." rows={6} className="w-full px-8 py-5 bg-white rounded-2xl shadow-sm border border-transparent focus:border-sanjivani-accent focus:ring-4 focus:ring-sanjivani-accent/10 focus:outline-none transition-all font-light"></textarea>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit" 
                  className="w-full btn-primary py-6 rounded-[1.5rem] flex items-center justify-center text-lg font-bold shadow-xl shadow-green-900/20"
                >
                  Send Message <Send size={20} className="ml-4" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[600px] w-full bg-gray-100 overflow-hidden relative">
        <div className="w-full h-full flex items-center justify-center text-gray-300 font-bold bg-sanjivani-light border-t border-gray-100 relative z-10">
          <div className="text-center">
            <MapPin size={48} className="mx-auto mb-4 opacity-20" />
            <p className="uppercase tracking-[0.3em] text-sm">Google Map Integration</p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-white to-transparent h-32 z-20"></div>
      </section>
    </motion.div>
  );
};

export default Contact;
