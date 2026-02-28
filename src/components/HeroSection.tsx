import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-[80vh] flex items-center bg-secondary pt-20 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <span className="section-subtitle">Welcome to CaterServ</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8">
              Book <span className="font-pacifico text-primary">Cater</span>Serv For Your Dream Event
            </h1>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">Book Now</a>
              <a href="#about" className="btn-primary">Know More</a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <img
              src="/images/hero.png"
              alt="CaterServ Hero - Diamond shaped food collage"
              className="max-w-full h-auto rounded"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
