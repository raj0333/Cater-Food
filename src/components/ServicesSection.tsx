import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchServices, type Service } from "@/services/fakeApi";
import { ArrowRight } from "lucide-react";

const ServicesSection = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetchServices().then(setServices);
  }, []);

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="section-subtitle">Our Services</span>
          <h2 className="section-title">What We Offer</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-card rounded-xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-border"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h4 className="font-bold text-lg text-foreground mb-2">{service.title}</h4>
              <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
              <a
                href="#"
                className="inline-flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all"
              >
                Read More <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
