import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchStats, type Stat } from "@/services/fakeApi";
import { Check } from "lucide-react";

const features = [
  "Fresh and Fast food Delivery",
  "24/7 Customer Support",
  "Easy Customization Options",
  "Delicious Deals for Delicious Meals",
];

const AboutSection = () => {
  const [stats, setStats] = useState<Stat[]>([]);

  useEffect(() => {
    fetchStats().then(setStats);
  }, []);

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/images/about.jpg"
              alt="About CaterServ"
              className="rounded-lg shadow-lg w-full object-cover"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">About Us</span>
            <h2 className="section-title">Trusted By 200 + satisfied clients</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore eit esdioilore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullaemco laboeeiris nisi ut aliquip ex ea commodo consequat.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {features.map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <Check size={14} className="text-primary-foreground" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <a href="#about" className="btn-primary">About Us</a>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: stat.id * 0.1 }}
              className="text-center"
            >
              <h3 className="text-5xl font-bold text-primary mb-2">{stat.value}</h3>
              <p className="text-muted-foreground font-semibold">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
