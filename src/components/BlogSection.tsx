import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchBlogs, type BlogPost } from "@/services/fakeApi";
import { ArrowRight } from "lucide-react";

const BlogSection = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);

  useEffect(() => {
    fetchBlogs().then(setBlogs);
  }, []);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="section-subtitle">Our Blog</span>
          <h2 className="section-title">Be First Who Read News</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group border border-border"
            >
              <div className="relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-2 rounded-lg text-center">
                  <span className="block text-xl font-bold leading-tight">{blog.date}</span>
                  <span className="block text-xs uppercase">{blog.month}</span>
                </div>
              </div>
              <div className="p-5">
                <a
                  href="#"
                  className="text-foreground font-bold text-lg hover:text-primary transition-colors inline-flex items-center gap-2"
                >
                  {blog.title}
                  <ArrowRight size={16} className="text-primary" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
