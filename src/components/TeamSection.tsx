import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchTeam, type TeamMember } from "@/services/fakeApi";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const TeamSection = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);

  useEffect(() => {
    fetchTeam().then(setTeam);
  }, []);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="section-subtitle">Our Team</span>
          <h2 className="section-title">We have experienced chef Team</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="text-center group"
            >
              <div className="relative overflow-hidden rounded-xl mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex justify-center gap-3">
                    {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                      <a
                        key={i}
                        href="#"
                        className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:opacity-80 transition-opacity"
                      >
                        <Icon size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <h4 className="text-lg font-bold text-foreground">{member.name}</h4>
              <p className="text-muted-foreground text-sm">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
