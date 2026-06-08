import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { sectors } from '../data/siteData';

const Footer: React.FC = () => {
  return (
    <footer className="bg-sanjivani-green text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-sanjivani-green font-bold text-xl">S</span>
              </div>
              <span className="text-white font-bold text-2xl tracking-tight">SANJIVANI</span>
            </div>
            <p className="text-green-100 leading-relaxed text-sm">
              A diversified group building responsible growth across businesses, communities, and innovation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-green-300 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-green-300 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-green-300 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-green-300 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold border-b border-green-700 pb-2">Quick Links</h3>
            <ul className="space-y-3 text-sm text-green-100">
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/businesses" className="hover:text-white transition-colors">Businesses</Link></li>
              <li><Link to="/sustainability" className="hover:text-white transition-colors">Sustainability</Link></li>
              <li><Link to="/governance" className="hover:text-white transition-colors">Governance</Link></li>
              <li><Link to="/investors" className="hover:text-white transition-colors">Investors</Link></li>
              <li><Link to="/newsroom" className="hover:text-white transition-colors">Newsroom</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Businesses */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold border-b border-green-700 pb-2">Businesses</h3>
            <ul className="space-y-3 text-sm text-green-100">
              {sectors.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link to={`/businesses/${s.id}`} className="hover:text-white transition-colors">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold border-b border-green-700 pb-2">Contact Us</h3>
            <ul className="space-y-4 text-sm text-green-100">
              <li className="flex items-start space-x-3">
                <MapPin className="mt-1 flex-shrink-0" size={18} />
                <span>Sahajanandnagar, P.O Shingnapur Tal. Kopargaon, Dist. Ahmednagar, Maharashtra</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} />
                <span>+91 2423 222 368</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} />
                <span>info@sanjivanigroup.org.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-green-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-green-200">
          <p>© 2026 Sanjivani Group. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
