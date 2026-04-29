'use client';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionWrapper from '../ui/SectionWrapper';
import GlowButton from '../ui/GlowButton';
import { Mail, Github, MapPin, Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (formData: FormData) => {
    const newErrors: Record<string, string> = {};
    const email = formData.get('email') as string;
    const name = formData.get('name') as string;
    const message = formData.get('message') as string;

    if (!name) newErrors.name = 'Full name is required';
    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!message) newErrors.message = 'Message is required';

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const formErrors = validateForm(formData);

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setStatus('idle');
      return;
    }

    setErrors({});
    setStatus('loading');

    try {
      // In production, configure your EmailJS service ID, template ID, and public key
      // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')
      
      // Simulating successful delivery for now
      await new Promise(resolve => setTimeout(resolve, 2000));
      setStatus('success');
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <SectionWrapper id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Column - Contact Info */}
        <div className="flex flex-col">
          <div className="inline-block px-3 py-1 bg-accent-cyan/10 border border-accent-cyan/20 rounded-full mb-8 w-fit">
            <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-widest">Connect</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-syne font-extrabold mb-8 leading-tight">
            Let&apos;s Build Something <br/><span className="text-accent-cyan">Amazing Together.</span>
          </h2>

          <p className="text-text-secondary text-lg mb-12 leading-relaxed max-w-md">
            Whether you have a project in mind, need a full-stack developer, or want to discuss AI — I&apos;m all ears.
          </p>

          <div className="space-y-8 mb-12">
            {[
              { icon: <Mail className="text-accent-cyan" />, label: 'Email Me', value: 'hello@vikrammaurya.dev' },
              { icon: <Github className="text-accent-violet" />, label: 'GitHub', value: 'github.com/imvikrammaurya' },
              { icon: <MapPin className="text-accent-green" />, label: 'Location', value: 'India 🇮🇳' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6 group" data-cursor="hover">
                <div className="w-12 h-12 rounded-xl bg-bg-secondary border border-border-subtle flex items-center justify-center group-hover:border-accent-cyan transition-colors">
                  {item.icon}
                </div>
                <div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{item.label}</div>
                  <div className="text-text-primary font-medium">{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="p-4 rounded-xl border border-accent-green/20 bg-accent-green/5 w-fit"
          >
            <span className="text-xs font-bold text-accent-green flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
              Available for freelance & full-time — Starting immediately
            </span>
          </motion.div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="glass-card p-8 md:p-10 rounded-3xl border border-border-default h-fit">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-bold text-text-primary uppercase tracking-widest">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  className={`bg-bg-primary border ${errors.name ? 'border-red-500' : 'border-border-subtle'} rounded-xl px-4 py-3 text-text-primary focus:border-accent-cyan focus:outline-none transition-colors`}
                  data-cursor="hover"
                />
                {errors.name && <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-[10px] text-red-500 font-bold">{errors.name}</motion.span>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-bold text-text-primary uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  className={`bg-bg-primary border ${errors.email ? 'border-red-500' : 'border-border-subtle'} rounded-xl px-4 py-3 text-text-primary focus:border-accent-cyan focus:outline-none transition-colors`}
                  data-cursor="hover"
                />
                {errors.email && <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-[10px] text-red-500 font-bold">{errors.email}</motion.span>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="project_type" className="text-xs font-bold text-text-primary uppercase tracking-widest">Project Type</label>
                <select
                  id="project_type"
                  name="project_type"
                  className="bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-text-primary focus:border-accent-cyan focus:outline-none transition-colors appearance-none"
                  data-cursor="hover"
                >
                  <option value="web">Web Application</option>
                  <option value="ai">AI/ML Project</option>
                  <option value="freelance">Freelance Work</option>
                  <option value="fulltime">Full-time Role</option>
                  <option value="hi">Just saying hi!</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-bold text-text-primary uppercase tracking-widest">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="How can I help you?"
                  className={`bg-bg-primary border ${errors.message ? 'border-red-500' : 'border-border-subtle'} rounded-xl px-4 py-3 text-text-primary focus:border-accent-cyan focus:outline-none transition-colors resize-none`}
                  data-cursor="hover"
                />
                {errors.message && <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-[10px] text-red-500 font-bold">{errors.message}</motion.span>}
              </div>
            </div>

            {/* Spam Protection Honeypot */}
            <input type="text" name="_honey" className="hidden" />

            <GlowButton 
              type="submit" 
              variant="primary" 
              className="w-full justify-center"
              onClick={() => {}}
            >
              {status === 'loading' ? (
                <><Loader2 className="animate-spin" size={18} /> Sending...</>
              ) : status === 'success' ? (
                <><CheckCircle2 className="text-white" size={18} /> Message Sent!</>
              ) : status === 'error' ? (
                <><AlertCircle size={18} /> Error Sending</>
              ) : (
                <><Send size={18} /> Send Message</>
              )}
            </GlowButton>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
