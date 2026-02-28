import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchTestimonials, type Testimonial } from "@/services/fakeApi";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetchTestimonials().then(setTestimonials);
  }, []);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  if (!testimonials.length) return null;

  const t = testimonials[current];

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="section-subtitle">Testimonial</span>
          <h2 className="section-title">What Our Customers says!</h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <img
              src={t.image}
              alt={t.name}
              className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-primary"
            />
            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} className="fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground italic mb-4 text-lg leading-relaxed">"{t.text}"</p>
            <h4 className="font-bold text-foreground text-lg">{t.name}</h4>
            <p className="text-primary text-sm">{t.profession}</p>
          </motion.div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
