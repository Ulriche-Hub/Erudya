import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background with modern abstract gradient */}
      <div className="absolute inset-0 bg-slate-900 -z-20"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 -z-10 mix-blend-overlay"></div>
      
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary-600/30 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-secondary-600/20 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-14 rounded-[3rem] shadow-2xl relative overflow-hidden"
        >
          {/* Shine effect */}
          <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[30deg] animate-[shine_5s_infinite]"></div>
          
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 text-white mb-8 shadow-lg">
            <Sparkles className="w-8 h-8" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            Prêt à booster vos <br className="hidden md:block" />
            résultats scolaires ?
          </h2>
          
          <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
            Rejoignez des milliers d'étudiants qui utilisent déjà Erudya pour exceller dans leurs études. L'inscription est gratuite.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-white text-primary-600 font-bold rounded-full hover:bg-slate-50 transition-colors shadow-xl hover:shadow-2xl hover:-translate-y-1 duration-300 flex items-center justify-center gap-2">
              Créer un compte gratuit
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          
          <p className="mt-6 text-sm text-slate-400">
            Aucune carte de crédit requise. 
          </p>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes shine {
          0% { left: -100%; }
          20% { left: 200%; }
          100% { left: 200%; }
        }
      `}</style>
    </section>
  );
};

export default CTA;
