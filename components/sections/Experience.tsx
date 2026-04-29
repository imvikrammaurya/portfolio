'use client';
import { motion } from 'motion/react';
import SectionWrapper from '../ui/SectionWrapper';
import { Briefcase, CheckCircle, Users, Clock } from 'lucide-react';
import Counter from '../ui/Counter';

export default function Experience() {
  const stats = [
    { icon: <Briefcase className="text-accent-cyan" />, value: '15+', label: 'Projects' },
    { icon: <Users className="text-accent-violet" />, value: '10+', label: 'Clients' },
    { icon: <CheckCircle className="text-accent-green" />, value: '100%', label: 'On-time Delivery' },
  ];

  return (
    <SectionWrapper id="experience">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-block px-3 py-1 bg-accent-green/10 border border-accent-green/20 rounded-full mb-6">
          <span className="text-[10px] font-bold text-accent-green uppercase tracking-widest">Experience</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-syne font-extrabold mb-8">Professional Journey</h2>
      </div>

      <div className="glass-card rounded-3xl p-8 lg:p-12 border border-border-default relative overflow-hidden group">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
          <div className="lg:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="text-2xl font-syne font-bold text-accent-cyan">Freelance Full Stack Developer</h3>
                <p className="text-text-secondary font-medium">2022 – Present · Remote</p>
              </div>
              <div className="px-4 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 w-fit">
                <span className="text-xs font-bold text-accent-cyan uppercase">2+ Years</span>
              </div>
            </div>

            <h4 className="text-text-primary font-bold mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              What I do:
            </h4>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {[
                'Build complete web applications from design to deployment',
                'Work with clients to understand business goals',
                'Handle frontend, backend, database, and DevOps',
                'Collaborate with design teams and other developers',
                'SEO optimization & Performance audit',
                'Third-party API & OAuth integration'
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-text-secondary text-sm">
                  <span className="text-accent-cyan">→</span> {item}
                </li>
              ))}
            </ul>

            <div className="space-y-4">
              <h4 className="text-text-primary font-bold text-sm uppercase tracking-widest">Clients include:</h4>
              <p className="text-text-secondary text-sm leading-relaxed">
                E-commerce businesses, Healthcare portals, Service-based companies, SaaS startups, and Local businesses looking to digitize their operations.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6 justify-center">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 10 }}
                className="bg-bg-secondary p-6 rounded-2xl border border-border-subtle flex items-center gap-6"
              >
                <div className="w-14 h-14 rounded-xl bg-bg-tertiary flex items-center justify-center border border-border-subtle group-hover:border-accent-cyan transition-colors">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-syne font-extrabold text-text-primary"><Counter value={stat.value} /></div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Background visual decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/5 blur-[100px] rounded-full pointer-events-none group-hover:bg-accent-cyan/10 transition-colors" />
      </div>
    </SectionWrapper>
  );
}
