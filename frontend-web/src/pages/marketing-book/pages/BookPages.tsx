/**
 * HOXBOX Marketing Book Pages
 * Individual page components extracted for modularity
 */

import React from 'react';
import { motion } from 'framer-motion';
import { PageContent } from './BookContent';

// ============================================
// PAGE TYPES
// ============================================

interface PageProps {
  page: any;
  theme: 'boy' | 'girl' | 'femboy';
  slogan: any;
  isRTL: boolean;
}

interface PageComponentProps extends PageProps {
  accentColor: string;
  gradient: string;
}

// ============================================
// THEME STYLES
// ============================================

const getThemeStyles = (theme: string) => {
  switch (theme) {
    case 'boy':
      return {
        bg: 'from-slate-900 to-slate-800',
        accent: '#00D4FF',
        text: 'text-cyan-400',
        textWhite: 'text-white'
      };
    case 'girl':
      return {
        bg: 'from-pink-50 to-pink-100',
        accent: '#FF69B4',
        text: 'text-pink-600',
        textWhite: 'text-pink-900'
      };
    default:
      return {
        bg: 'from-purple-950 to-purple-900',
        accent: '#C084FC',
        text: 'text-purple-400',
        textWhite: 'text-white'
      };
  }
};

// ============================================
// COVER PAGE
// ============================================

export const CoverPage: React.FC<PageProps> = ({ page, theme, slogan }) => {
  const styles = getThemeStyles(theme);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`absolute inset-0 bg-gradient-to-br ${styles.bg} p-8 flex flex-col justify-center items-center overflow-hidden`}
      style={{ background: page.backgroundGradient }}
    >
      {/* Decorative */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>
      
      {/* Logo */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative z-10 mb-8"
      >
        <h1 
          className="text-6xl md:text-8xl font-bold text-white tracking-wider"
          style={{ 
            textShadow: `0 0 40px ${styles.accent}80`,
          }}
        >
          HOXBOX
        </h1>
      </motion.div>
      
      {/* Tagline */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className={`text-xl md:text-2xl mb-12 ${styles.text}`}
      >
        {page.content.headline}
      </motion.p>
      
      {/* Features */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="flex gap-8 mb-12"
      >
        {page.content.features?.map((f: any, i: number) => (
          <div key={i} className="text-center">
            <span className="text-4xl block mb-2">{f.icon}</span>
            <span className="text-sm text-white/80">{f.title}</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
};

// ============================================
// CONTENT PAGE
// ============================================

export const ContentPage: React.FC<PageProps> = ({ page, theme, slogan, isRTL }) => {
  const styles = getThemeStyles(theme);
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className={`absolute inset-0 bg-gradient-to-br ${styles.bg} p-8 overflow-hidden`}
      style={{ background: page.backgroundGradient }}
    >
      {/* Glow */}
      <div 
        className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl opacity-20"
        style={{ background: styles.accent }}
      />
      
      {/* Content */}
      <div className={`relative z-10 h-full flex flex-col ${isRTL ? 'text-right' : 'text-left'}`}>
        {/* Header */}
        <div className="mb-6">
          <motion.h2
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`text-3xl md:text-4xl font-bold mb-2 ${styles.textWhite}`}
          >
            {page.title}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2 }}
            className="h-1 w-20 rounded-full"
            style={{ background: styles.accent }}
          />
        </div>
        
        {/* Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Text */}
          <div className="flex flex-col justify-center">
            <motion.h3
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className={`text-2xl font-bold mb-4 ${styles.text}`}
            >
              {page.content.headline}
            </motion.h3>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className={`text-base mb-6 leading-relaxed ${styles.textWhite}80`}
            >
              {page.content.description}
            </motion.p>
          </div>
          
          {/* Features */}
          <div className="flex flex-col justify-center">
            <div className="grid grid-cols-1 gap-4">
              {page.content.features?.map((feature: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * (index + 1) }}
                  className={`p-4 rounded-xl backdrop-blur-sm border border-white/10`}
                  style={{ background: `${styles.accent}10` }}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{feature.icon}</span>
                    <div>
                      <h4 className={`font-bold ${styles.textWhite}`}>{feature.title}</h4>
                      <p className={`text-sm ${styles.textWhite}70`}>{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================
// FINAL PAGE
// ============================================

export const FinalPage: React.FC<PageProps> = ({ page, theme, slogan }) => {
  const styles = getThemeStyles(theme);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`absolute inset-0 bg-gradient-to-br ${styles.bg} p-8 flex flex-col justify-center items-center`}
      style={{ background: page.backgroundGradient }}
    >
      <motion.h2
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl md:text-5xl font-bold text-white mb-4"
      >
        {page.content.headline}
      </motion.h2>
      
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-lg text-center max-w-2xl mb-8 text-white/80"
      >
        {page.content.description}
      </motion.p>
      
      {page.showSlogan && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          {/* Slogan would be rendered here */}
        </motion.div>
      )}
      
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 px-8 py-4 rounded-full text-white font-bold text-lg"
        style={{ 
          background: `linear-gradient(135deg, ${styles.accent}, ${styles.accent}dd)`,
          boxShadow: `0 0 30px ${styles.accent}60`
        }}
      >
        Get Started Now
      </motion.button>
    </motion.div>
  );
};

export default { CoverPage, ContentPage, FinalPage };