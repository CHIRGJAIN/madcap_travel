import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { blogs } from "@/data/mock";

const BlogPreview = () => (
  <section className="py-20 lg:py-28">
    <div className="container-luxury">
      <AnimatedSection className="flex items-end justify-between mb-12">
        <div>
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">From the Blog</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold">
            Travel <span className="text-gradient-gold">Inspiration</span>
          </h2>
        </div>
        <Link to="/blog" className="hidden sm:block text-primary font-medium hover:text-primary/80 transition-colors">
          View All →
        </Link>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.slice(0, 3).map((blog, i) => (
          <motion.div
            key={blog.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <Link to={`/blog/${blog.slug}`} className="group block rounded-2xl overflow-hidden border border-border bg-card card-hover">
              <div className="relative h-48 overflow-hidden">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                  {blog.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-serif font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">{blog.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{blog.excerpt}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{blog.readTime} min read</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="sm:hidden text-center mt-8">
        <Link to="/blog" className="text-primary font-medium">View All Posts →</Link>
      </div>
    </div>
  </section>
);

export default BlogPreview;
