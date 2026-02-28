import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchEvents, type EventItem } from "@/services/fakeApi";

const categories = ["All Events", "Wedding", "Corporate", "Cocktail", "Buffet"];

const EventsSection = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All Events");

  useEffect(() => {
    fetchEvents().then(setEvents);
  }, []);

  const filtered =
    activeCategory === "All Events"
      ? events
      : events.filter((e) => e.category === activeCategory);

  return (
    <section id="events" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <span className="section-subtitle">Latest Events</span>
          <h2 className="section-title">Our Social & Professional Events Gallery</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-semibold text-sm transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((event, idx) => (
            <motion.div
              key={event.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-all duration-300 flex items-center justify-center">
                <h4 className="text-primary-foreground font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {event.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
