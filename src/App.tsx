/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dog, 
  Moon, 
  MapPin, 
  Star, 
  Calendar, 
  Phone, 
  Mail, 
  ChevronRight, 
  Menu, 
  X, 
  Camera,
  Heart,
  ShieldCheck,
  Clock
} from 'lucide-react';

const SERVICES = [
  {
    id: 'walking',
    title: 'Dog Walking',
    description: 'High-energy outdoor adventures or gentle strolls tailored to your dog\'s fitness level.',
    price: 'From $25 / walk',
    icon: MapPin,
    details: '30 or 60-minute sessions available.'
  },
  {
    id: 'overnight',
    title: 'Overnight Sitting',
    description: 'Personalized care in your home so your pet can maintain their routine and feel safe.',
    price: 'From $75 / night',
    icon: Moon,
    details: 'Feeding, walks, and lots of cuddles included.'
  },
  {
    id: 'dropin',
    title: 'Drop-in Visits',
    description: 'Quick check-ins for feeding, potty breaks, and social time while you\'re at work.',
    price: 'From $20 / visit',
    icon: Clock,
    details: 'Great for puppies and senior pets.'
  }
];

const TESTIMONIALS = [
  {
    name: 'Sarah Jenkins',
    pet: 'Bella (Golden Retriever)',
    text: 'Absolutely wonderful! I received daily photos and updates. Bella was so happy when I got home.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    pet: 'Luna & Simba (Cats)',
    text: 'Reliable and trustworthy. It\'s hard to find someone who handles cats so well. Highly recommend.',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    pet: 'Cooper (Beagle)',
    text: 'Very professional. Cooper loves his walks and I love knowing he\'s in good hands.',
    rating: 5
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen selection:bg-brand-border selection:text-brand-sage">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div 
            className="flex items-center gap-2.5 cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-3.5 h-3.5 bg-brand-tan rounded-full" />
            <span className="font-bold text-xl tracking-tight text-brand-sage uppercase">Paws & Palms</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 font-medium text-brand-muted">
            {['Services', 'About', 'Testimonials', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-brand-sage transition-colors text-sm"
                id={`nav-${item.toLowerCase()}`}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('booking')}
              className="px-6 py-2 bg-brand-tan text-white rounded-lg font-semibold hover:opacity-90 transition-all active:scale-95 text-sm"
              id="nav-book-now"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-brand-sage" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 w-full bg-brand-bg border-b border-brand-border shadow-xl md:hidden"
            >
              <div className="flex flex-col p-6 gap-4 font-medium text-brand-muted">
                {['Services', 'About', 'Testimonials', 'Contact', 'Booking'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-left py-2 hover:text-brand-sage"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="bg-brand-sage rounded-[20px] p-12 md:p-16 text-white relative overflow-hidden flex flex-col md:flex-row items-center gap-12 shadow-2xl">
            <div className="flex-1 space-y-8 z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="hero-badge"
                id="hero-label"
              >
                Trusted by 200+ Pet Parents
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-6xl font-semibold leading-[1.1]"
                id="hero-title"
              >
                Care that feels <br />
                just like home.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg opacity-90 max-w-lg leading-relaxed"
                id="hero-description"
              >
                Professional pet care when you can't be there. We specialize in maintaining routines and providing peaceful companionship for your loved ones.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4 pt-4"
                id="hero-cta"
              >
                <button 
                  onClick={() => scrollToSection('booking')}
                  className="px-8 py-3.5 bg-brand-tan text-white rounded-lg font-bold hover:opacity-90 transition-all active:scale-95 text-base"
                >
                  View Services
                </button>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex-1 relative hidden lg:block"
              id="hero-image-container"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img 
                  src="https://picsum.photos/seed/happy-dog-cat/800/1000" 
                  alt="Happy Dog and Cat" 
                  className="w-full aspect-[4/3] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute right-[-40px] bottom-[-40px] w-64 h-64 bg-white/5 rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-sage">Everything Your Pet Needs</h2>
            <p className="text-brand-muted text-lg">We become your pet's favorite temporary guardian, sticking to their routines and keeping them stress-free.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 bg-white rounded-[20px] border border-brand-border hover:border-brand-tan transition-all hover:shadow-xl hover:-translate-y-2 relative overflow-hidden"
                id={`service-${service.id}`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-bg rounded-full -mr-16 -mt-16 group-hover:bg-[#F0F4F0] transition-colors" />
                
                <div className="relative z-10 space-y-6">
                  <div className="service-icon-bg">
                    <service.icon size={20} />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-base font-semibold text-brand-sage">{service.title}</h3>
                    <p className="text-brand-muted text-xs leading-relaxed">{service.description}</p>
                  </div>

                  <div className="pt-2 border-t border-brand-border flex items-center justify-between">
                    <p className="text-brand-tan font-bold text-sm">{service.price}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-20">
            <div className="flex-1 relative group" id="about-image">
              <div className="rounded-[20px] overflow-hidden shadow-xl aspect-square relative z-10">
                <img 
                  src="https://picsum.photos/seed/pet-sitter/600/600" 
                  alt="Pet Sitter with animals" 
                  className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-brand-sage p-8 rounded-[20px] text-white z-20 shadow-xl max-w-[240px]">
                <p className="text-2xl font-bold mb-1">8+ Years</p>
                <p className="text-sm opacity-80 uppercase tracking-wider font-bold">Experience</p>
              </div>
            </div>

            <div className="flex-1 space-y-8" id="about-content">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-brand-sage">Guardian at Heart.</h2>
                <div className="h-1 w-20 bg-brand-tan rounded-full" />
              </div>
              
              <div className="space-y-6 text-brand-muted text-lg leading-relaxed">
                <p>
                  Being a pet sitter is about more than just playing with animals; it’s about becoming a temporary guardian and keeping a household running smoothly. 
                </p>
                <p>
                  Whether it's precise feeding schedules or administering delicate medications, I handle every detail with the same level of care you would. 
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 bg-brand-border rounded text-brand-sage">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-sage">Fully Bonded</h4>
                    <p className="text-sm text-brand-muted">And insured for peace of mind.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 bg-brand-border rounded text-brand-sage">
                    <Camera size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-sage">Photo Updates</h4>
                    <p className="text-sm text-brand-muted">Daily gallery of your pets.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 px-6 bg-brand-sage">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">Happy Paws, Happy Clients</h2>
            <p className="text-white/70 text-lg">Read what local pet parents are saying about our care.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-8 bg-brand-khaki rounded-[20px] flex flex-col gap-4"
                id={`testimonial-${i}`}
              >
                <div className="flex gap-0.5 text-brand-tan">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-brand-sage text-sm italic font-medium leading-relaxed">"{t.text}"</p>
                <div className="mt-auto pt-4 border-t border-brand-sage/10">
                  <div className="flex items-center justify-between">
                    <p className="text-brand-sage text-[10px] font-bold uppercase tracking-wider opacity-70">— {t.name}</p>
                    <p className="text-brand-sage/50 text-[10px] uppercase">{t.pet}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scheduling Placeholder */}
      <section id="booking" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-sage">Book Your Pet's Next Stay</h2>
            <p className="text-brand-muted text-lg">Select a service and time that works best for you and your fur-family.</p>
          </div>

          <div className="bg-white rounded-[20px] shadow-sm border border-brand-border overflow-hidden relative flex flex-col" id="booking-container">
            <div className="booking-header">
              <h3 className="font-semibold text-brand-sage">Schedule a Meet & Greet</h3>
              <p className="text-brand-muted text-xs">Choose a time that works for you and your pet</p>
            </div>
            
            {/* CALENDLY PLACEHOLDER */}
            <div className="m-4 aspect-[16/8] bg-[#F9F9F9] rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-[#D1D1D1]">
              <Calendar size={32} className="text-[#CCC] mb-3" />
              <span className="text-[#999] font-semibold text-xs tracking-wider uppercase">CALENDLY / SAVVYCAL EMBED ZONE</span>
              <p className="text-[#BBB] text-[11px] mt-2 max-w-[220px] text-center leading-relaxed">
                Dynamic scheduling widget will render in this container
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-10" id="contact-info">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold">Have Questions? <br /> Let's Talk Pets.</h2>
                <p className="text-brand-muted text-lg">I'm happy to hop on a quick call or respond to an email to discuss your pet's specific needs.</p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between py-4 border-b border-brand-border">
                  <span className="text-brand-muted text-sm">hello@pawsandpalms.com</span>
                  <span className="font-bold text-sm uppercase tracking-wider">Contact Support</span>
                </div>
              </div>
            </div>

            <form 
              className="bg-white p-10 rounded-[20px] shadow-sm space-y-6 border border-brand-border" 
              id="contact-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">Your Name</label>
                  <input type="text" className="w-full bg-[#F5F7F5] border border-brand-border rounded-lg px-4 py-3 outline-none focus:border-brand-tan transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">Email Address</label>
                  <input type="email" className="w-full bg-[#F5F7F5] border border-brand-border rounded-lg px-4 py-3 outline-none focus:border-brand-tan transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">Message</label>
                <textarea rows={4} className="w-full bg-[#F5F7F5] border border-brand-border rounded-lg px-4 py-3 outline-none focus:border-brand-tan transition-all" placeholder="Tell us about your requirements..."></textarea>
              </div>
              <button className="px-8 py-3 bg-brand-tan text-white rounded-lg font-bold hover:opacity-90 transition-all shadow-md active:scale-95 text-sm uppercase tracking-wider">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-white border-t border-brand-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="space-y-4 max-w-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-3.5 h-3.5 bg-brand-tan rounded-full" />
                <span className="font-bold text-xl tracking-tight text-brand-sage uppercase">Paws & Palms</span>
              </div>
              <p className="text-brand-muted text-sm leading-relaxed">Care that feels just like home. Professional pet care when you can't be there.</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-16">
              <div className="space-y-6">
                <h4 className="font-bold text-brand-sage uppercase text-xs tracking-widest">Navigation</h4>
                <ul className="space-y-3 text-brand-muted text-sm">
                  <li><button onClick={() => scrollToSection('services')} className="hover:text-brand-tan transition-colors">Services</button></li>
                  <li><button onClick={() => scrollToSection('about')} className="hover:text-brand-tan transition-colors">About Me</button></li>
                  <li><button onClick={() => scrollToSection('testimonials')} className="hover:text-brand-tan transition-colors">Reviews</button></li>
                  <li><button onClick={() => scrollToSection('booking')} className="hover:text-brand-tan transition-colors">Schedule Visit</button></li>
                </ul>
              </div>
              <div className="space-y-6 text-brand-muted">
                <h4 className="font-bold text-brand-sage uppercase text-xs tracking-widest">Inquiries</h4>
                <div className="flex flex-col gap-2 text-sm">
                  <span className="hover:text-brand-tan cursor-pointer transition-colors">Instagram</span>
                  <span className="hover:text-brand-tan cursor-pointer transition-colors">Facebook</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-10 border-t border-brand-border text-brand-muted/60 text-[11px] uppercase tracking-wider font-semibold">
            <p>© 2024 Paws & Palms. All rights reserved.</p>
            <div className="flex gap-8">
              <span>Privacy</span>
              <span>Terms</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
