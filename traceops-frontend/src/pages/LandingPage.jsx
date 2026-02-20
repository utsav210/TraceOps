import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';
import Login from './Login';

const LandingPage = () => {
  const { t } = useTranslation();
  const [counters, setCounters] = useState({
    cases: 0,
    accuracy: 0,
    languages: 0,
    time: 0,
  });

  useEffect(() => {
    const animateCounter = (key, target, duration = 2000) => {
      let start = 0;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCounters((prev) => ({ ...prev, [key]: target }));
          clearInterval(timer);
        } else {
          setCounters((prev) => ({ ...prev, [key]: Math.floor(start) }));
        }
      }, 16);
    };

    animateCounter('cases', 12400);
    animateCounter('accuracy', 98.3);
    animateCounter('languages', 3);
    animateCounter('time', 90);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Navbar />

      <Login  className="mt-7"/>
      
      {/* Animated background particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      {/* <section className="pt-32 pb-20 px-6 relative z-10">
        <div className="container mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-6xl md:text-8xl mb-6 text-primary"
            style={{ textShadow: '0 0 30px rgba(0, 200, 255, 0.5)' }}
          >
            {t('landing.heroTitle')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto"
          >
            {t('landing.heroSubtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center"
          >
            <Link to="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-4"
              >
                {t('landing.analyzeNow')}
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section> */}

      {/* Stats Row */}
      <section className="py-12 px-6 relative z-10">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: `${counters.cases.toLocaleString()}+`, label: t('landing.stats.casesAnalyzed') },
              { value: `${counters.accuracy}%`, label: t('landing.stats.detectionAccuracy') },
              { value: `${counters.languages}`, label: t('landing.stats.languagesSupported') },
              { value: `< ${counters.time} sec`, label: t('landing.stats.avgAnalysisTime') },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-6 text-center"
              >
                <div className="text-3xl font-heading text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 relative z-10">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-4 text-primary">
              {t('landing.howItWorks.title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our AI-powered platform makes scam detection simple and accessible. Follow these three easy steps to get started.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop Only) */}
            <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            
            {[
              { key: 'step1', icon: '📤', number: '01' },
              { key: 'step2', icon: '🤖', number: '02' },
              { key: 'step3', icon: '📄', number: '03' },
            ].map((step, idx) => (
              <motion.div
                key={step.key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="glass-panel p-8 text-center relative"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-sm">{step.number}</span>
                  </div>
                </div>
                
                <div className="mt-4 mb-6">
                  <div className="text-6xl mb-4">{step.icon}</div>
                </div>
                
                <h3 className="font-heading text-2xl mb-4 text-primary">
                  {t(`landing.howItWorks.${step.key}.title`)}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {t(`landing.howItWorks.${step.key}.description`)}
                </p>
                
                {/* Arrow (between steps, desktop only) */}
                {idx < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-primary text-2xl">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          
          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <a href="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-4"
              >
                {t('landing.analyzeNow')}
              </motion.button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* File Type Support */}
      <section className="py-20 px-6 relative z-10">
        <div className="container mx-auto">
          <h2 className="font-heading text-4xl text-center mb-12 text-primary">
            Supported File Types
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { key: 'audio', formats: 'MP3, WAV, M4A' },
              { key: 'video', formats: 'MP4, AVI, MOV' },
              { key: 'pdf', formats: 'PDF' },
              { key: 'image', formats: 'JPG, PNG, WEBP' },
            ].map((type, idx) => (
              <motion.div
                key={type.key}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-6 text-center"
              >
                <div className="text-4xl mb-3">{type.key === 'audio' ? '🎵' : type.key === 'video' ? '🎬' : type.key === 'pdf' ? '📄' : '🖼️'}</div>
                <h3 className="font-heading text-xl mb-2 text-primary">
                  {t(`landing.fileTypes.${type.key}`)}
                </h3>
                <p className="text-sm text-gray-600">{type.formats}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-12 px-6 border-t border-primary/20 relative z-10">
        <div className="container mx-auto">
          <p className="text-center text-gray-600 mb-6 text-sm">
            {t('landing.footer.disclaimer')}
          </p>
          <div className="flex justify-center space-x-6 mb-6">
            <Link to="/privacy" className="text-gray-600 hover:text-primary text-sm">
              {t('landing.footer.privacy')}
            </Link>
            <Link to="/terms" className="text-gray-600 hover:text-primary text-sm">
              {t('landing.footer.terms')}
            </Link>
            <Link to="/contact" className="text-gray-600 hover:text-primary text-sm transition-colors">
              {t('landing.footer.contact')}
            </Link>
          </div>
          <p className="text-center text-gray-500 text-xs">
            © 2024 TraceOps. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
