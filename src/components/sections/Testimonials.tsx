import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Farida Malik",
    role: "Parent",
    content: "My son's grades improved dramatically within just 3 months at Scholars Edge Academy. The teachers here are incredibly dedicated and the small class sizes ensure every student gets proper attention. Highly recommended!",
    image: "/parent-farida.png"
  },
  {
    name: "Usman Ahmed",
    role: "Student, A-Levels",
    content: "The teaching methodology at Scholars Edge is exceptional. My physics and chemistry results went from C grades to A's in one semester. The faculty genuinely cares about student success.",
    image: "/student-usman.png"
  },
  {
    name: "Nadia Siddiqui",
    role: "Parent",
    content: "We enrolled both our children at Scholars Edge Academy and the results speak for themselves. The progress reports keep us informed every week. A truly professional institution.",
    image: "/parent-nadia.png"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-50 rounded-full blur-3xl -z-10 translate-y-1/3 -translate-x-1/3" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-primary font-semibold text-sm mb-4">
            Success Stories
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            What Parents and Students Say
          </h2>
          <p className="text-slate-600 text-lg">
            Don't just take our word for it. Hear from the families who have experienced the Scholars Edge difference.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-slate-100" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-slate-700 italic mb-8 relative z-10 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover shadow-sm"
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
}
