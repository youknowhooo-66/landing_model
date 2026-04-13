"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { heroContent } from "@/constants/content";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <SectionWrapper
      id="hero"
      className="bg-slate-50 dark:bg-slate-950"
      // Decoração Esquerda
      leftDecoration={
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 20 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative flex items-center justify-center"
        >
          {/* O brilho (Glow) atrás */}
          <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-[80px] h-40 w-40" />
          {/* O ícone nítido na frente */}
          <Zap size={120} className="text-blue-600 dark:text-blue-400 relative z-10" />
        </motion.div>
      }
      // Decoração Direita
      rightDecoration={
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: -20 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="relative flex items-center justify-center"
        >
          {/* O brilho (Glow) atrás */}
          <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-[80px] h-40 w-40" />
          {/* O ícone nítido na frente */}
          <Shield size={120} className="text-purple-600 dark:text-purple-400 relative z-10" />
        </motion.div>
      }
    >
      <div className="text-center space-y-8">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          {heroContent.title}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
        >
          {heroContent.subtitle}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" className="group">
            {heroContent.cta.primary}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="outline" size="lg">
            {heroContent.cta.secondary}
          </Button>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
