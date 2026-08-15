import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Clock, Trophy, ChevronRight } from 'lucide-react';

const quizzes = [
  {
    id: 1,
    subject: 'Mathématiques',
    level: 'Terminale',
    title: 'Fonctions Exponentielles',
    questions: 15,
    time: '20 min',
    progress: 75,
    color: 'bg-blue-500',
  },
  {
    id: 2,
    subject: 'Physique-Chimie',
    level: 'Première',
    title: 'Cinématique et Dynamique',
    questions: 20,
    time: '30 min',
    progress: 40,
    color: 'bg-primary-500',
  },
  {
    id: 3,
    subject: 'SVT',
    level: 'Troisième',
    title: 'Génétique et Évolution',
    questions: 10,
    time: '15 min',
    progress: 0,
    color: 'bg-secondary-500',
  }
];

const QuizSection = () => {
  return (
    <section id="quiz" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Text Content */}
          <div className="flex-1 lg:pr-10 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 text-rose-600 font-medium text-sm mb-6 border border-rose-100"
            >
              <BrainCircuit className="w-4 h-4" />
              <span>Apprentissage interactif</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight"
            >
              Évaluez vos connaissances avec nos <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-orange-500">Quiz Interactifs</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 mb-8"
            >
              Ne vous contentez pas de lire vos cours. Mettez-vous à l'épreuve avec des milliers de questions générées par matière et par niveau. Obtenez vos résultats instantanément avec des corrections détaillées.
            </motion.p>
            
            <motion.ul 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4 mb-10 text-left"
            >
              {['Gagnez des badges et de l\'XP à chaque réussite', 'Suivez vos statistiques et votre progression', 'Défiez vos amis et d\'autres étudiants'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center text-secondary-600">
                    <Trophy className="w-3 h-3" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
            
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="btn-primary w-full sm:w-auto"
            >
              Voir tous les quiz
            </motion.button>
          </div>

          {/* Interactive Quiz Cards Visual */}
          <div className="flex-1 w-full max-w-lg mx-auto lg:max-w-none relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-100 to-white rounded-3xl transform rotate-3 -z-10 shadow-lg"></div>
            <div className="absolute inset-0 bg-slate-50 rounded-3xl transform -rotate-2 -z-10 shadow-md"></div>
            
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100 flex flex-col gap-5">
              {quizzes.map((quiz, index) => (
                <motion.div 
                  key={quiz.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="group p-5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 block">
                        {quiz.subject} • {quiz.level}
                      </span>
                      <h4 className="text-lg font-bold text-slate-800">{quiz.title}</h4>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-primary-600" />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <div className="flex items-center gap-1">
                      <BrainCircuit className="w-4 h-4" />
                      <span>{quiz.questions} Qts</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{quiz.time}</span>
                    </div>
                  </div>
                  
                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-slate-600">Progression</span>
                      <span className="text-slate-900">{quiz.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${quiz.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                        className={`h-full rounded-full ${quiz.color}`}
                      ></motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default QuizSection;
