import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, GraduationCap, Library, Target, ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 'exercices',
    title: 'Exercices',
    description: 'Des milliers d\'exercices corrigés pour vous entraîner.',
    icon: <Target className="w-8 h-8" />,
    color: 'bg-blue-50 text-blue-600 border-blue-100',
    hoverColor: 'group-hover:bg-blue-600 group-hover:text-white',
  },
  {
    id: 'examens',
    title: 'Anciens Examens',
    description: 'Sujets des années précédentes pour toutes les filières.',
    icon: <FileText className="w-8 h-8" />,
    color: 'bg-primary-50 text-primary-600 border-primary-100',
    hoverColor: 'group-hover:bg-primary-600 group-hover:text-white',
  },
  {
    id: 'concours',
    title: 'Concours',
    description: 'Préparez les concours d\'entrée aux grandes écoles.',
    icon: <GraduationCap className="w-8 h-8" />,
    color: 'bg-purple-50 text-purple-600 border-purple-100',
    hoverColor: 'group-hover:bg-purple-600 group-hover:text-white',
  },
  {
    id: 'livres',
    title: 'Livres Scolaires',
    description: 'Bibliothèque numérique de manuels et œuvres au programme.',
    icon: <Library className="w-8 h-8" />,
    color: 'bg-secondary-50 text-secondary-600 border-secondary-100',
    hoverColor: 'group-hover:bg-secondary-600 group-hover:text-white',
  },
  {
    id: 'quiz',
    title: 'Quiz Interactifs',
    description: 'Testez vos connaissances rapidement et de façon ludique.',
    icon: <BookOpen className="w-8 h-8" />,
    color: 'bg-rose-50 text-rose-600 border-rose-100',
    hoverColor: 'group-hover:bg-rose-600 group-hover:text-white',
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Categories = () => {
  return (
    <section id="ressources" className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="section-title mb-4">Tout ce dont vous avez besoin pour réussir</h2>
          <p className="text-slate-600 text-lg">
            Explorez notre vaste catalogue de ressources pédagogiques classées par niveau et matière.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((cat, index) => (
            <motion.div 
              key={cat.id} 
              variants={itemVariants}
              className={`group p-8 rounded-3xl border ${cat.color.split(' ')[2]} bg-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full`}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${cat.color} ${cat.hoverColor}`}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{cat.title}</h3>
              <p className="text-slate-600 mb-6 flex-grow">{cat.description}</p>
              
              <div className="flex items-center text-sm font-semibold text-slate-500 group-hover:text-primary-600 transition-colors mt-auto">
                Parcourir
                <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
          
          {/* Empty state / explore more card */}
          <motion.div 
            variants={itemVariants}
            className="p-8 rounded-3xl border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-center h-full hover:bg-slate-100 transition-colors duration-300 cursor-pointer"
          >
            <h3 className="text-lg font-bold text-slate-700 mb-2">Voir toutes les matières</h3>
            <p className="text-slate-500 text-sm mb-4">Maths, Physique, SVT, Philosophie, Histoire-Géo...</p>
            <button className="px-5 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium hover:border-primary-300 hover:text-primary-600 transition-colors shadow-sm">
              Explorer le catalogue
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;
