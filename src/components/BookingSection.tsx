import { motion } from "framer-motion";

const BookingSection = () => {
  return (
    <section
      id="menu"
      className="py-20 relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url(/images/background-site.jpg)" }}
    >
      <div className="absolute inset-0 bg-foreground/85" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 border border-primary rounded-full text-primary text-sm font-semibold uppercase tracking-wider mb-4">
            Book Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Where you want Our Services
          </h2>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <select className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/30 text-primary-foreground focus:outline-none focus:border-primary">
            <option value="">Select Country</option>
            <option>USA</option>
            <option>UK</option>
            <option>India</option>
          </select>
          <select className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/30 text-primary-foreground focus:outline-none focus:border-primary">
            <option value="">Select City</option>
            <option>New York</option>
            <option>London</option>
            <option>Mumbai</option>
          </select>
          <select className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/30 text-primary-foreground focus:outline-none focus:border-primary">
            <option value="">Select Palace</option>
            <option>Grand Hall</option>
            <option>Royal Garden</option>
            <option>Beach Resort</option>
          </select>
          <select className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/30 text-primary-foreground focus:outline-none focus:border-primary">
            <option value="">Event Type</option>
            <option>Big Event</option>
            <option>Small Event</option>
          </select>
          <select className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/30 text-primary-foreground focus:outline-none focus:border-primary">
            <option value="">No. Of People</option>
            <option>100-200</option>
            <option>300-400</option>
            <option>500-600</option>
            <option>700-800</option>
            <option>900-1000</option>
            <option>1000+</option>
          </select>
          <select className="w-full px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/30 text-primary-foreground focus:outline-none focus:border-primary">
            <option value="">Food Type</option>
            <option>Vegetarian</option>
            <option>Non Vegetarian</option>
          </select>
          <div className="md:col-span-2 lg:col-span-3 text-center mt-4">
            <button type="submit" className="btn-primary px-12">
              Submit Now
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingSection;
