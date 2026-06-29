import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from '../utils/router';
import { Motion } from '../utils/motion';
import {
  Droplets, Heart, Shield, Clock, Zap, Users, Building2, Truck, Bell,
  ChevronRight, Star, CheckCircle, ArrowRight, Phone, Mail, MapPin,
  Activity, Database, Search, Award, Globe
} from 'lucide-react';
import { mockTestimonials, mockFAQs } from '../data/mockData';

function AnimatedCounter({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); observer.disconnect(); } }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTimeout(() => setVisible(true), delay); observer.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
      {children}
    </div>
  );
}

const features = [
  { icon: Zap, title: 'Real-Time Matching', desc: 'Instant blood-to-need matching with AI-powered algorithms across all blood groups.', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  { icon: Shield, title: 'Cold-Chain Monitoring', desc: 'Temperature-controlled logistics with live sensor tracking throughout delivery.', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { icon: Bell, title: 'Emergency Alerts', desc: 'Instant push notifications for critical blood shortages and emergency requests.', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20' },
  { icon: Database, title: 'Live Inventory', desc: 'Real-time blood bank inventory with expiry tracking and automated restocking alerts.', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  { icon: Globe, title: 'Multi-City Network', desc: 'Connect across cities with a unified platform spanning 50+ hospitals and blood banks.', color: 'text-violet-500', bg: 'bg-violet-50 dark:bg-violet-900/20' },
  { icon: Award, title: 'Donor Rewards', desc: 'Recognize and reward regular donors with certificates, badges, and health insights.', color: 'text-pink-500', bg: 'bg-pink-50 dark:bg-pink-900/20' },
];

const roles = [
  { icon: Building2, title: 'Hospitals', desc: 'Search blood availability, raise emergency requests, and track deliveries in real-time.', color: 'from-blue-400 to-blue-600', count: '48+' },
  { icon: Heart, title: 'Blood Banks', desc: 'Manage inventory, process requests, track donors, and dispatch blood efficiently.', color: 'from-rose-400 to-rose-600', count: '23+' },
  { icon: Users, title: 'Donors', desc: 'Schedule donations, track history, earn rewards, and respond to emergency calls.', color: 'from-emerald-400 to-emerald-600', count: '1,247+' },
  { icon: Truck, title: 'Delivery Partners', desc: 'Manage pickups, optimize routes, and maintain cold-chain standards end-to-end.', color: 'from-amber-400 to-amber-600', count: '86+' },
];

const steps = [
  { step: '01', title: 'Hospital Raises Request', desc: 'A hospital identifies a blood need and raises a request with blood group, quantity, and urgency level.', color: 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400' },
  { step: '02', title: 'BloodLink Matches', desc: 'Our system instantly matches the request with the nearest blood bank that has the required blood group.', color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' },
  { step: '03', title: 'Blood Bank Confirms', desc: 'The blood bank verifies availability, packs the blood units, and prepares them for pickup.', color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' },
  { step: '04', title: 'Delivery Dispatched', desc: 'A trained delivery partner picks up the blood in a temperature-controlled vehicle and rushes to the hospital.', color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' },
];

const stats = [
  { label: 'Lives Saved', value: 12480, suffix: '+', icon: Heart, color: 'text-white' },
  { label: 'Registered Donors', value: 1247, suffix: '+', icon: Users, color: 'text-white' },
  { label: 'Partner Hospitals', value: 48, suffix: '+', icon: Building2, color: 'text-white' },
  { label: 'Deliveries Completed', value: 3200, suffix: '+', icon: Truck, color: 'text-white' },
];

export function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);
  const navigate = useNavigate();

  const handleContact = (e: React.FormEvent) => { e.preventDefault(); setContactSent(true); };

  function scrollTo(id: string) {
    if (id === 'home') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section id="home" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50/50 to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-200/30 dark:bg-rose-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-200/30 dark:bg-blue-900/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div style={{ animation: 'fadeInLeft 0.7s ease forwards' }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 dark:bg-rose-900/30 rounded-full text-rose-600 dark:text-rose-400 text-sm font-medium mb-6">
                <Activity className="w-4 h-4 animate-pulse" />
                Intelligent Emergency Blood Supply Chain
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 dark:text-white mb-6">
                Every Drop
                <span className="block bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">Saves a Life</span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-lg">
                BloodLink connects hospitals, blood banks, donors, and delivery partners in real-time to ensure critical blood is available when every second counts.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <button onClick={() => navigate('/register')} className="btn-primary px-8 py-3.5 text-base flex items-center justify-center gap-2">
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={() => scrollTo('how-it-works')} className="btn-secondary px-8 py-3.5 text-base flex items-center justify-center gap-2">
                  How It Works <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-6">
                {[{ label: 'Hospitals', val: '48+' }, { label: 'Donors', val: '1,247+' }, { label: 'Cities', val: '12+' }].map(item => (
                  <div key={item.label}>
                    <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{item.val}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block" style={{ animation: 'fadeInRight 0.7s ease 0.2s both' }}>
              <div className="relative w-full h-[480px]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center shadow-2xl animate-float">
                    <Droplets className="w-32 h-32 text-white opacity-90" />
                  </div>
                </div>
                {[
                  { pos: 'top-4 left-4', icon: '🏥', title: 'Apollo Hospital', sub: 'O+ Needed — Emergency', color: 'from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20' },
                  { pos: 'top-4 right-4', icon: '🩸', title: 'LifeBlood Bank', sub: '342 Units Available', color: 'from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20' },
                  { pos: 'bottom-20 left-4', icon: '🚚', title: 'Delivery En Route', sub: '8 min ETA', color: 'from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20' },
                  { pos: 'bottom-4 right-4', icon: '✅', title: 'Blood Delivered', sub: 'Kokilaben Hospital', color: 'from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20' },
                ].map((card, i) => (
                  <div key={i} className={`absolute ${card.pos} bg-gradient-to-br ${card.color} backdrop-blur-sm border border-white/60 dark:border-slate-700/50 rounded-2xl p-3 shadow-lg min-w-40`}
                    style={{ animation: `fadeIn 0.5s ease ${0.5 + i * 0.15}s both` }}>
                    <div className="text-2xl mb-1">{card.icon}</div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{card.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{card.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="py-16 bg-gradient-to-r from-rose-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 100} className="text-center text-white">
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-4xl font-extrabold"><AnimatedCounter end={stat.value} />{stat.suffix}</p>
                <p className="text-rose-100 text-sm mt-1 font-medium">{stat.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">Features</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mt-2 mb-4">Everything You Need</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">A comprehensive platform built for modern healthcare blood supply chain management.</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <FadeIn key={f.title} delay={i * 80}>
                <div className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft hover:-translate-y-1 hover:shadow-card transition-all duration-300 h-full">
                  <div className={`w-12 h-12 rounded-2xl ${f.bg} flex items-center justify-center mb-4`}>
                    <f.icon className={`w-6 h-6 ${f.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">About BloodLink</span>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mt-2 mb-5">Why BloodLink?</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                Every year, thousands of lives are lost due to lack of timely blood availability. BloodLink was created to eliminate this gap — building an intelligent network that bridges the critical distance between those who have blood and those who need it.
              </p>
              <div className="space-y-3">
                {['Reduces emergency response time by up to 70%', 'Zero data sharing between hospitals and donors', 'End-to-end cold-chain compliance', 'HIPAA & DISHA compliant platform', '24/7 emergency support network', 'Automated expiry management & alerts'].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                    <span className="text-sm text-slate-600 dark:text-slate-400">{item}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
                {roles.map(role => (
                  <div key={role.title} className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-soft border border-slate-100 dark:border-slate-700">
                    <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-3`}>
                      <role.icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{role.count}</p>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{role.title}</p>
                    <p className="text-xs text-slate-400 mt-1">{role.desc}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">Process</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mt-2 mb-4">How It Works</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400">From request to delivery in under 60 minutes.</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <FadeIn key={step.step} delay={i * 120}>
                <div className="relative text-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 h-full">
                  <div className={`w-12 h-12 rounded-2xl ${step.color} font-bold text-lg flex items-center justify-center mx-auto mb-4`}>{step.step}</div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Workflow */}
      <section className="py-16 bg-gradient-to-br from-rose-600 to-pink-700">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm font-medium mb-6">
              <Bell className="w-4 h-4 animate-pulse" /> Emergency Response Active
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">Emergency Workflow</h2>
            <p className="text-rose-100 text-lg mb-8">When minutes matter, our system responds in seconds.</p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-white">
              {['Request Raised', '→', 'Matched in 30s', '→', 'Dispatched in 5min', '→', 'Delivered <60min'].map((item, i) => (
                <span key={i} className={item === '→' ? 'text-rose-300 text-xl font-bold' : 'bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2.5 font-semibold text-sm'}>
                  {item}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mt-2">Trusted by Healthcare Heroes</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockTestimonials.map((t, i) => (
              <FadeIn key={t.id} delay={i * 100}>
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-soft border border-slate-100 dark:border-slate-700 h-full">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-100 to-pink-100 dark:from-rose-900/30 dark:to-pink-900/30 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-4 h-4 text-rose-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{t.name}</p>
                      <p className="text-xs text-slate-400">{t.role}</p>
                      <p className="text-xs text-rose-500 font-medium">{t.org}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">FAQs</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mt-2">Frequently Asked Questions</h2>
          </FadeIn>
          <div className="space-y-3">
            {mockFAQs.map(faq => (
              <div key={faq.id} className="rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{faq.q}</span>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === faq.id ? 'rotate-90' : ''}`} />
                </button>
                {openFaq === faq.id && (
                  <div className="px-5 pb-4">
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:to-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">Contact</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mt-2">Get In Touch</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {[
                { Icon: Phone, label: 'Call Us', val: '+91-1800-BLOOD-1', sub: 'Mon–Sat, 9am–6pm' },
                { Icon: Mail, label: 'Email Us', val: 'contact@bloodlink.health', sub: 'Response within 24 hours' },
                { Icon: MapPin, label: 'Visit Us', val: 'Mumbai, Maharashtra', sub: 'Head Office — India' },
              ].map(item => (
                <div key={item.label} className="flex gap-4">
                  <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <item.Icon className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{item.label}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.val}</p>
                    <p className="text-xs text-slate-400">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-soft border border-slate-100 dark:border-slate-700">
              {contactSent ? (
                <div className="flex flex-col items-center justify-center h-full py-8 text-center">
                  <CheckCircle className="w-12 h-12 text-emerald-500 mb-3" />
                  <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-1">Message Sent!</h3>
                  <p className="text-sm text-slate-500">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleContact} className="space-y-4">
                  {[{ label: 'Your Name', key: 'name', type: 'text', placeholder: 'Rahul Sharma' },
                    { label: 'Email Address', key: 'email', type: 'email', placeholder: 'rahul@example.com' }].map(f => (
                    <div key={f.key}>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">{f.label}</label>
                      <input type={f.type} required value={(contactForm as Record<string, string>)[f.key]}
                        onChange={e => setContactForm({ ...contactForm, [f.key]: e.target.value })}
                        className="input-field text-sm" placeholder={f.placeholder} />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Message</label>
                    <textarea required rows={4} value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                      className="input-field text-sm resize-none" placeholder="How can we help you?" />
                  </div>
                  <button type="submit" className="btn-primary w-full py-3">Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative p-12 rounded-3xl overflow-hidden bg-gradient-to-br from-rose-500 to-pink-600 shadow-2xl">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <Droplets className="absolute top-4 right-8 w-20 h-20 text-white rotate-12" />
              <Heart className="absolute bottom-4 left-8 w-16 h-16 text-white -rotate-12" />
            </div>
            <div className="relative">
              <h2 className="text-4xl font-extrabold text-white mb-4">Ready to Save Lives?</h2>
              <p className="text-rose-100 text-lg mb-8">Join thousands of healthcare professionals using BloodLink.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={() => navigate('/register')} className="bg-white text-rose-600 px-8 py-3.5 rounded-xl font-bold hover:bg-rose-50 transition-all shadow-lg inline-flex items-center gap-2 justify-center">
                  Register Now <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={() => navigate('/login')} className="bg-white/20 text-white border border-white/40 px-8 py-3.5 rounded-xl font-semibold hover:bg-white/30 transition-all">
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
