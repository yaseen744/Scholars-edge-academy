import React from "react";
import { motion } from "framer-motion";

export function Gallery() {
  // Using fallback images if generated ones failed, but aiming for the ones specified
  const images = [
    { src: "/hero-study.png", alt: "A modern classroom with students studying" },
    { src: "/about-classroom.png", alt: "A teacher explaining on a whiteboard" },
    { src: "/hero-study.png", alt: "Students in a computer lab" },
    { src: "/about-classroom.png", alt: "A science lab with equipment" },
    { src: "/hero-study.png", alt: "Group study session" },
    { src: "/about-classroom.png", alt: "A teacher and student in a one-on-one session" }
  ];

  return (
    <section id="gallery" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-primary font-semibold text-sm mb-4">
            Campus Life
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Life at Scholars Edge
          </h2>
          <p className="text-slate-600 text-lg">
            Take a glimpse into our modern facilities, engaging classrooms, and collaborative learning environment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative aspect-[4/3] rounded-xl overflow-hidden group shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
