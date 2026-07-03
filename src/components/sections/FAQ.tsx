import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I enroll my child at Scholars Edge Academy?",
    answer: "You can enroll by calling us at 0311-3404105, sending a WhatsApp message, or visiting our campus at Block 13-B, Gulshan-e-Iqbal, Karachi. We also offer a free demo class before enrollment."
  },
  {
    question: "What are the tuition fees?",
    answer: "Our fees are competitive and vary by subject and grade level. We believe quality education should be accessible. Please contact us for a detailed fee structure tailored to your child's requirements."
  },
  {
    question: "Do you offer online classes?",
    answer: "Yes, we offer both online and in-person classes. Our online platform ensures the same quality of education with live sessions, recordings, and digital study materials."
  },
  {
    question: "How can I book a free demo class?",
    answer: "Simply call or WhatsApp us at 0311-3404105 or fill out the contact form on our website. We'll schedule a demo class at a time that suits you."
  },
  {
    question: "What are the class timings?",
    answer: "We offer flexible timings including morning (8am–12pm), afternoon (2pm–6pm), and evening (6pm–9pm) batches on weekdays and weekends."
  },
  {
    question: "How many students are in each batch?",
    answer: "We maintain a maximum of 15 students per batch to ensure personalized attention and quality instruction for every student."
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-lg">
            Have questions? We have answers to help you make an informed decision.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-200">
              <AccordionTrigger className="text-left text-lg font-medium text-slate-900 hover:text-primary transition-colors py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 text-base leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
