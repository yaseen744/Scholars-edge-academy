import React from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  MonitorPlay, 
  GraduationCap, 
  Banknote, 
  LineChart, 
  UserCheck, 
  Briefcase, 
  ClipboardCheck 
} from "lucide-react";

const features = [
  {
    title: "Experienced Teachers",
    icon: <GraduationCap className="w-6 h-6 text-primary" />,
    description: "Learn from Karachi's top educators with proven track records."
  },
  {
    title: "Small Batch Classes",
    icon: <Users className="w-6 h-6 text-primary" />,
    description: "Maximum 15 students per batch for focused learning."
  },
  {
    title: "Weekly Tests",
    icon: <ClipboardCheck className="w-6 h-6 text-primary" />,
    description: "Regular assessments to track progress and readiness."
  },
  {
    title: "Online & Physical",
    icon: <MonitorPlay className="w-6 h-6 text-primary" />,
    description: "Flexible learning modes to suit your convenience."
  },
  {
    title: "Affordable Fees",
    icon: <Banknote className="w-6 h-6 text-primary" />,
    description: "Premium education accessible at competitive rates."
  },
  {
    title: "Progress Reports",
    icon: <LineChart className="w-6 h-6 text-primary" />,
    description: "Detailed performance tracking shared with parents."
  },
  {
    title: "Individual Attention",
    icon: <UserCheck className="w-6 h-6 text-primary" />,
    description: "Personalized mentoring to overcome academic weaknesses."
  },
  {
    title: "Career Guidance",
    icon: <Briefcase className="w-6 h-6 text-primary" />,
    description: "Expert counseling for future academic and career choices."
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Why Choose Scholars Edge?
          </h2>
          <p className="text-slate-600 text-lg">
            We provide an environment where students don't just study—they excel. Our comprehensive approach ensures holistic academic growth.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-6 rounded-xl border border-slate-100 hover:border-primary/20 bg-slate-50 hover:bg-white hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
