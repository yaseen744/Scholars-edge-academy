import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Target, Heart } from "lucide-react";

export function About() {
  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "Proven Track Record",
      description: "Consistent academic excellence with top-tier results in board and Cambridge exams."
    },
    {
      icon: <Target className="w-6 h-6 text-primary" />,
      title: "Focused Methodology",
      description: "Structured lesson plans, regular assessments, and clear academic goals."
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Expert Faculty",
      description: "Highly qualified educators from Karachi's most prestigious institutions."
    },
    {
      icon: <Heart className="w-6 h-6 text-primary" />,
      title: "Personalized Care",
      description: "Small batch sizes ensuring individual attention for every student's unique needs."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img 
                src="/about-classroom.png" 
                alt="Classroom at Scholars Edge Academy" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-slate-100 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-50 rounded-full -z-10" />
            
            <div className="absolute -bottom-8 left-8 bg-white p-6 rounded-xl shadow-xl border border-slate-100 hidden md:block">
              <div className="text-4xl font-bold text-primary mb-1">6+</div>
              <div className="text-slate-600 font-medium">Years of Excellence</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-primary font-semibold text-sm mb-6">
              About Scholars Edge
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              A Legacy of Academic Brilliance in Karachi
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Scholars Edge Academy is a professional tuition academy empowering students in Pakistan to achieve academic excellence. We believe in providing quality education that goes beyond rote learning, focusing on conceptual clarity and exam preparation.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Our Mission
                </h3>
                <p className="text-slate-600">
                  To provide accessible, high-quality education that equips students with the knowledge and skills needed to excel in their academic pursuits.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Our Vision
                </h3>
                <p className="text-slate-600">
                  To be the most trusted educational institution in Karachi, known for shaping bright minds and successful futures.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Why Parents Trust Us</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {features.map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="shrink-0 mt-1">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-slate-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
