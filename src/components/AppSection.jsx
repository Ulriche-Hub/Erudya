import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Download, Star, WifiOff, Bell, BookOpen, Search, Play, ChevronRight, Home, FileText, HelpCircle, User } from 'lucide-react';

const AppSection = () => {
  return (
    <section id="application" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      {/* Background circles */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary-600/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-secondary-600/20 blur-3xl"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Phone Mockup Image */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex-1 w-full max-w-md mx-auto"
          >
            <div className="relative mx-auto w-[280px] h-[580px] bg-slate-800 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl shadow-primary-900/50 overflow-hidden">
              {/* Fake Notch */}
              <div className="absolute top-0 inset-x-0 h-6 bg-slate-800 rounded-b-xl w-32 mx-auto z-30"></div>

              {/* Erudya App UI */}
              <div className="relative w-full h-full bg-slate-100 pt-8 text-slate-900 z-10 flex flex-col">
                {/* App Header */}
                <div className="px-4 py-3 bg-white">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5">
                      <div className="bg-primary-600 p-1 rounded-lg">
                        <BookOpen className="w-3.5 h-3.5 text-white" />
                      </div>
                      <span className="text-sm font-bold">Erudya</span>
                    </div>
                    <div className="relative">
                      <Bell className="w-4 h-4 text-slate-500" />
                      <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-primary-500 rounded-full"></span>
                    </div>
                  </div>
                  <p className="text-lg font-bold">Bonjour Amina</p>
                  <p className="text-[10px] text-slate-500">Prête à réviser aujourd'hui ?</p>
                  <div className="mt-3 flex items-center gap-2 bg-slate-100 rounded-full px-3 py-1.5">
                    <Search className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[10px] text-slate-400">Rechercher un cours, un exercice...</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 px-4 py-3 space-y-3 overflow-hidden">
                  {/* Quiz card */}
                  <div className="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-2xl p-3 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-medium bg-white/20 rounded-full px-2 py-0.5">Quiz</span>
                      <span className="text-[10px]">8/10</span>
                    </div>
                    <p className="text-xs font-bold leading-snug">Algèbre : équations du second degré</p>
                    <div className="mt-2 h-1.5 bg-white/20 rounded-full">
                      <div className="h-full w-4/5 bg-white rounded-full"></div>
                    </div>
                    <div className="mt-3 flex items-center gap-1.5">
                      <Play className="w-3 h-3 fill-current" />
                      <span className="text-[10px] font-medium">Continuer</span>
                    </div>
                  </div>

                  {/* Section title */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold">Mes ressources</span>
                    <span className="text-[10px] text-primary-600 font-medium">Voir tout</span>
                  </div>

                  {/* Resource item */}
                  <div className="bg-white rounded-xl p-2.5 flex items-center gap-2.5 shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-secondary-100 text-secondary-600 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-semibold truncate">Bac Maths 2023 — Corrigé</p>
                      <p className="text-[9px] text-slate-400">PDF · 2,4 Mo · Hors-ligne</p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
                  </div>

                  {/* Resource item */}
                  <div className="bg-white rounded-xl p-2.5 flex items-center gap-2.5 shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-semibold truncate">Physique — Chapitre 4</p>
                      <p className="text-[9px] text-slate-400">PDF · 1,1 Mo · Hors-ligne</p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
                  </div>
                </div>

                {/* Bottom nav */}
                <div className="bg-white border-t border-slate-100 px-6 py-2.5 flex items-center justify-between">
                  <Home className="w-4 h-4 text-primary-600" />
                  <FileText className="w-4 h-4 text-slate-300" />
                  <div className="-mt-6 w-10 h-10 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                    <Play className="w-4 h-4 text-white" />
                  </div>
                  <HelpCircle className="w-4 h-4 text-slate-300" />
                  <User className="w-4 h-4 text-slate-300" />
                </div>
              </div>

              {/* Gradient Overlay for realism */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/30 z-20 pointer-events-none"></div>
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            >
              Emportez vos révisions <br />
              <span className="text-primary-400">partout avec vous</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-400 text-lg mb-10"
            >
              Téléchargez notre application mobile gratuite pour iOS et Android. Profitez d'une expérience optimisée, même sans connexion internet.
            </motion.p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                { icon: <WifiOff />, title: "Mode Hors-ligne", desc: "Consultez vos PDF téléchargés sans internet." },
                { icon: <Bell />, title: "Rappels", desc: "Planifiez vos sessions de révision quotidiennes." },
                { icon: <Smartphone />, title: "Interface UI/UX", desc: "Design pensé pour un confort de lecture optimal." },
                { icon: <Star />, title: "Favoris", desc: "Sauvegardez vos exercices et cours préférés." },
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="flex gap-4 text-left"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-primary-400">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-400">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button className="w-full sm:w-auto px-8 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center gap-3">
                <Download className="w-5 h-5" />
                App Store
              </button>
              <button className="w-full sm:w-auto px-8 py-3 bg-slate-800 text-white font-bold rounded-xl border border-slate-700 hover:bg-slate-700 transition-colors flex items-center justify-center gap-3">
                <Download className="w-5 h-5" />
                Google Play
              </button>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default AppSection;
