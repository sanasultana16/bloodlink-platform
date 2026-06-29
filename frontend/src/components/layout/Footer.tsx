import React, { useState } from 'react';
import { useNavigate } from '../../utils/router';
import { Droplets, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart, ArrowRight } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  const links = {
    Platform: [
      { label: 'Features', href: '#features' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Hospitals', href: '/register', isRoute: true },
      { label: 'Blood Banks', href: '/register', isRoute: true },
    ],
    Community: [
      { label: 'Donors', href: '/register', isRoute: true },
      { label: 'Delivery Partners', href: '/register', isRoute: true },
      { label: 'Careers', href: '#' },
      { label: 'About Us', href: '#about' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
      { label: 'Contact Us', href: '#contact' },
      { label: 'FAQs', href: '#faqs' },
    ],
  };

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">BloodLink</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-5 max-w-xs">
              Connecting hospitals, blood banks, donors, and delivery partners to ensure blood availability when every second matters.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-slate-400"><Mail className="w-4 h-4 text-rose-400" /> contact@bloodlink.health</div>
              <div className="flex items-center gap-2 text-slate-400"><Phone className="w-4 h-4 text-rose-400" /> +91-1800-BLOOD-1</div>
              <div className="flex items-center gap-2 text-slate-400"><MapPin className="w-4 h-4 text-rose-400" /> Mumbai, India</div>
            </div>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{group}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item.label}>
                    {(item as { isRoute?: boolean }).isRoute ? (
                      <button onClick={() => navigate(item.href)} className="text-sm text-slate-400 hover:text-rose-400 transition-colors text-left">{item.label}</button>
                    ) : (
                      <a href={item.href} className="text-sm text-slate-400 hover:text-rose-400 transition-colors">{item.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-slate-800/50 rounded-2xl border border-slate-700">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-white font-semibold">Stay Updated</h4>
              <p className="text-slate-400 text-sm mt-0.5">Get the latest news about blood availability and health tips.</p>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <Heart className="w-4 h-4 fill-current" /> Thanks for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 w-full sm:w-auto">
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" required
                  className="flex-1 sm:w-52 px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-rose-500" />
                <button type="submit" className="btn-primary px-4 py-2.5 text-sm flex items-center gap-1.5 whitespace-nowrap">
                  Subscribe <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} BloodLink. Made with <Heart className="inline w-3.5 h-3.5 text-rose-500 fill-current" /> to save lives.
          </p>
          <div className="flex items-center gap-3">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 bg-slate-700 hover:bg-rose-600 rounded-lg flex items-center justify-center transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
