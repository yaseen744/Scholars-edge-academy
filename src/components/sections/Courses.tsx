import React from "react";
import { motion } from "framer-motion";
import { Calculator, Book, Atom, Beaker, Dna, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";

const courses = [
  {
    title: "Mathematics",
    icon: <Calculator className="w-8 h-8 text-primary" />,
    description: "Master complex concepts from algebra to calculus. Our structured approach builds strong problem-solving skills essential for competitive exams."
  },
  {
    title: "English",
    icon: <Book className="w-8 h-8 text-primary" />,
    description: "Develop exceptional reading, writing, and comprehension skills. Focus on grammar, literature analysis, and effective communication."
  },
  {
    title: "Physics",
    icon: <Atom className="w-8 h-8 text-primary" />,
    description: "Understand the fundamental laws of nature. We simplify complex theories with practical examples and rigorous numerical practice."
  },
  {
    title: "Chemistry",
    icon: <Beaker className="w-8 h-8 text-primary" />,
    description: "Explore the elements of the universe. Comprehensive coverage of organic and inorganic chemistry with clear conceptual breakdowns."
  },
  {
    title: "Biology",
    icon: <Dna className="w-8 h-8 text-primary" />,
    description: "Discover the science of life. Detailed study of anatomy, genetics, and ecosystems with engaging visual aids and diagrams."
  },
  {
    title: "Computer Science",
    icon: <Monitor className="w-8 h-8 text-primary" />,
    description: "Learn modern programming and logic. From basic computing concepts to advanced coding languages tailored to the curriculum."
  }
];

export function Courses() {
  return (
    <section id="courses" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-primary font-semibold text-sm mb-4">
            Our Curriculum
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Premium Courses for Academic Success
          </h2>
          <p className="text-slate-600 text-lg">
            We offer specialized tutoring in core subjects, designed to build a strong foundation and achieve top grades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
                {course.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{course.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {course.description}
              </p>
              <Button variant="outline" className="w-full text-primary border-primary/20 hover:bg-blue-50">
                Learn More
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
