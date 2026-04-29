'use client';
import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const socialLinks = [
    { icon: <Github size={20} />, href: 'https://github.com/imvikrammaurya', label: 'GitHub' },
    { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/imvikrammaurya', label: 'LinkedIn' },
    { icon: <Twitter size={20} />, href: 'https://twitter.com/imvikrammaurya', label: 'Twitter' },
    { icon: <Mail size={20} />, href: 'mailto:hello@vikrammaurya.dev', label: 'Email' },
  ];

  return (
    <footer className="bg-bg-secondary border-t border-border-subtle py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Info */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <div className="text-3xl font-syne font-extrabold text-accent-cyan">VM.</div>
            </Link>
            <p className="text-text-secondary max-w-sm mb-6 leading-relaxed">
              Full Stack Developer & AI Enthusiast building the next generation of intelligent web applications.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-bg-tertiary border border-border-subtle flex items-center justify-center text-text-secondary hover:text-accent-cyan hover:border-accent-cyan transition-all"
                  aria-label={social.label}
                  data-cursor="hover"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text-primary font-bold mb-6">Navigation</h4>
            <ul className="space-y-4">
              {['About', 'Skills', 'Projects', 'AI Journey', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-text-secondary hover:text-accent-cyan transition-colors text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-text-primary font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="text-text-secondary text-sm">India 🇮🇳</li>
              <li className="text-text-secondary text-sm">hello@vikrammaurya.dev</li>
              <li className="text-text-secondary text-sm font-bold text-accent-green">Available for Freelance</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-text-muted text-xs text-center md:text-left">
            © 2025 Vikram Maurya. All rights reserved. Built with Next.js · Deployed on Vercel
          </p>
          <div className="flex items-center gap-2 text-text-muted text-xs">
            <span>Designed & developed with</span>
            <Heart size={14} className="text-accent-violet fill-accent-violet" />
            <span>by Vikram Maurya</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
