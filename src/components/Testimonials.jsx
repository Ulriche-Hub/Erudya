import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Amadou Diallo",
    role: "Étudiant en Terminale S",
    content: "Grâce à Erudya, j'ai pu trouver tous les anciens sujets du baccalauréat avec leurs corrigés. Ma moyenne en maths a augmenté de 4 points !",
    avatar: "https://i.pravatar.cc/150?img=11",
    rating: 5
  },
  {
    id: 2,
    name: "Sophie T.",
    role: "Étudiante en Première",
    content: "L'application mobile est géniale. Je télécharge mes fiches de révision le matin avec le wifi de l'école et je révise dans le bus en rentrant, sans connexion.",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 5
  },
  {
    id: 3,
    name: "Marc L.",
    role: "Prépa Scientifique",
    content: "Les quiz interactifs m'aident énormément à mémoriser les formules de physique. C'est ludique et vraiment efficace par rapport aux livres classiques.",
    avatar: "https://i.pravatar.cc/150?img=12",
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative quotes */}
      <Quote className="absolute top-10 left-10 w-64 h-64 text-slate-200/50 -rotate-12 -z-0" />
      <Quote className="absolute bottom-10 right-10 w-64 h-64 text-slate-200/50 rotate-12 -z-0" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="section-title mb-4">Ce que disent nos étudiants</h2>
          <p className="text-slate-600 text-lg">
            Rejoignez une communauté d'apprenants motivés et découvrez comment Erudya a transformé leurs révisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow relative"
            >
              <div className="flex gap-1 text-amber-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'fill-current' : 'text-slate-200 fill-slate-200'}`} />
                ))}
              </div>
              
              <p className="text-slate-700 leading-relaxed mb-8 relative">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-100"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
