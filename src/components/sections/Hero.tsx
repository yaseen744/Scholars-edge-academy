import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Users, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-slate-50">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/40 z-10" />
        <img
          src="/hero-study.png"
          alt="Students studying"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl text-white"
          >
            <motion.div variants={itemVariants} className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium text-blue-100">
              Premium Tuition Academy in Karachi
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
                Empowering Students to Achieve <span className="text-blue-400">Academic Excellence</span>
              </h1>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-lg leading-relaxed">
                Join Karachi's most trusted tuition academy. We provide expert guidance, personalized attention, and a proven methodology for exceptional results.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 h-14 rounded-full shadow-lg shadow-primary/30"
                onClick={() => scrollToSection("#contact")}
              >
                Book a Free Demo Class
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-semibold px-8 h-14 rounded-full backdrop-blur-sm"
                onClick={() => scrollToSection("#courses")}
              >
                View Courses
              </Button>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hidden lg:flex justify-end"
          >
            <div className="relative w-full max-w-md">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/20 blur-3xl rounded-full rounded-full" />
              
              <div className="relative flex flex-col gap-4 z-10">
                <motion.div 
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex items-center gap-4 ml-12 shadow-2xl"
                >
                  <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-300">
                    <Users size={24} />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">200+</div>
                    <div className="text-slate-300 text-sm font-medium">Students Enrolled</div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex items-center gap-4 mr-12 shadow-2xl"
                >
                  <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-300">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">15+</div>
                    <div className="text-slate-300 text-sm font-medium">Expert Teachers</div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex items-center gap-4 ml-6 shadow-2xl"
                >
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-300">
                    <Trophy size={24} />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">98%</div>
                    <div className="text-slate-300 text-sm font-medium">Success Rate</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
