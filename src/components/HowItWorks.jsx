import React from 'react';
import { motion } from 'framer-motion';
import { Search, Download, CheckCircle } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Rechercher',
    description: 'Trouvez la ressource exacte dont vous avez besoin en filtrant par classe, matière ou type de document.',
    icon: <Search className="w-8 h-8" />,
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: 2,
    title: 'Télécharger',
    description: 'Consultez en ligne ou téléchargez les documents en PDF pour y accéder même sans connexion internet.',
    icon: <Download className="w-8 h-8" />,
    color: 'from-primary-400 to-primary-600',
  },
  {
    id: 3,
    title: 'Réviser',
    description: 'Pratiquez avec les corrections détaillées, passez les quiz interactifs et suivez votre progression.',
    icon: <CheckCircle className="w-8 h-8" />,
    color: 'from-secondary-400 to-secondary-600',
  }
];

const HowItWorks = () => {
  return (
    <section id="comment-ca-marche" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="section-title mb-4">Comment ça marche ?</h2>
          <p className="text-slate-600 text-lg">
            Une méthode simple et efficace pour améliorer vos résultats scolaires en trois étapes.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-slate-200 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex flex-col items-center text-center"
              >
                <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${step.color} p-1 mb-8 shadow-xl`}>
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                    <div className={`bg-gradient-to-br ${step.color} text-transparent bg-clip-text`}>
                      {step.icon}
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <span className="absolute -top-10 -left-6 text-8xl font-black text-slate-100 -z-10 select-none">
                    {step.id}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
