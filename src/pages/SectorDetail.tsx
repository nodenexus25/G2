import React, { useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products, sectors } from '../data/siteData';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

const SectorDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const baseListPath = location.pathname.startsWith('/businesses') ? '/businesses' : '/sectors';
  const baseLabel = baseListPath === '/businesses' ? 'Businesses' : 'Sectors';
  const sector = sectors.find(s => s.id === id);
  const sectorProducts = products.filter((p) => p.sectorId === sector?.id).slice(0, 6);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!sector) {
      navigate(baseListPath);
    }
  }, [id, sector, navigate, baseListPath]);

  if (!sector) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to={baseListPath}
          className="inline-flex items-center text-sm font-bold text-sanjivani-accent hover:gap-2 transition-all mb-12 uppercase tracking-widest"
        >
          <ArrowLeft size={16} className="mr-2" /> Back to {baseLabel}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full">
              Core Sector
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-sanjivani-green mb-8 tracking-tighter leading-tight">
              {sector.title}
            </h1>
            <p className="text-xl text-gray-500 mb-10 leading-relaxed font-light">
              {sector.details}
            </p>
            
            <div className="space-y-4 mb-12">
              {['Sustainable Growth', 'Community Impact', 'Innovative Solutions', 'Global Standards'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-sanjivani-accent" size={20} />
                  <span className="text-gray-600 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Link 
              to="/contact" 
              className="px-10 py-4 bg-sanjivani-green text-white font-bold rounded-full hover:bg-sanjivani-accent transition-all inline-flex items-center group"
            >
              Inquire Now <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/3]">
              <img 
                src={sector.image} 
                alt={sector.title} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-sanjivani-accent/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-sanjivani-green/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>

        {sectorProducts.length > 0 && (
          <div className="mt-28">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-sanjivani-accent mb-4">Products</div>
                <h2 className="text-4xl md:text-5xl font-black text-sanjivani-green tracking-tight">Featured Offerings</h2>
              </div>
              <Link to="/contact" className="text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:underline underline-offset-4">
                Request Information
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {sectorProducts.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="rounded-[2.5rem] overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
                >
                  <div className="h-44 overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-8">
                    <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400 mb-3">{p.category}</div>
                    <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-3">{p.name}</div>
                    <div className="text-gray-500 font-light leading-relaxed mb-6">{p.description}</div>
                    <Link to="/contact" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-3 transition-all">
                      Enquire <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Other Sectors Navigation */}
        <div className="mt-40">
          <h2 className="text-3xl font-black text-sanjivani-green mb-12 tracking-tight">Explore Other Sectors</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {sectors.filter(s => s.id !== id).slice(0, 4).map((otherSector) => (
              <Link 
                key={otherSector.id}
                to={`${baseListPath}/${otherSector.id}`}
                className="group p-6 bg-sanjivani-light rounded-3xl hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-sanjivani-accent/20"
              >
                <h3 className="text-lg font-black text-sanjivani-green group-hover:text-sanjivani-accent transition-colors mb-2">
                  {otherSector.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2 font-light">
                  {otherSector.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SectorDetail;
