import React from "react";
import { motion } from "framer-motion";

const teachers = [
  {
    name: "Ahmad Raza",
    subject: "Mathematics",
    qualification: "M.Sc Mathematics (University of Karachi)",
    experience: "8 Years Experience",
    image: "/teacher-ahmad.png"
  },
  {
    name: "Saba Iqbal",
    subject: "English & Literature",
    qualification: "MA English (University of Punjab)",
    experience: "6 Years Experience",
    image: "/teacher-saba.png"
  },
  {
    name: "Dr. Fahad Khan",
    subject: "Physics & Chemistry",
    qualification: "Ph.D Physics (NED University)",
    experience: "12 Years Experience",
    image: "/teacher-fahad.png"
  },
  {
    name: "Ayesha Noor",
    subject: "Biology & Computer Science",
    qualification: "M.Phil Biotechnology (Aga Khan University)",
    experience: "7 Years Experience",
    image: "/teacher-ayesha.png"
  }
];

export function Teachers() {
  return (
    <section id="teachers" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-primary font-semibold text-sm mb-4">
            Our Faculty
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Learn from the Best
          </h2>
          <p className="text-slate-600 text-lg">
            Our experienced educators are dedicated to unlocking every student's potential through expert guidance and mentorship.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100"
            >
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={teacher.image} 
                  alt={teacher.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-1">{teacher.name}</h3>
                <p className="text-primary font-medium mb-3">{teacher.subject}</p>
                <div className="space-y-1 text-sm text-slate-600">
                  <p>{teacher.qualification}</p>
                  <p>{teacher.experience}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
