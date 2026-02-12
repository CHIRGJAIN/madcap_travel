import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/shared/WhatsAppCTA";
import LoginModal from "@/components/shared/LoginModal";
import InquiryDrawer from "@/components/shared/InquiryDrawer";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { blogs } from "@/data/mock";

const Blog = () => (
  <div className="min-h-screen">
    <Navbar />
    <main className="pt-24 pb-20">
      <section className="py-12 lg:py-16">
        <div className="container-luxury">
          <AnimatedSection>
            <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Stories & Guides</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-8">
              Travel <span className="text-gradient-gold">Blog</span>
            </h1>
          </AnimatedSection>

          {/* Featured */}
          {blogs[0] && (
            <AnimatedSection className="mb-12">
              <Link to={`/blog/${blogs[0].slug}`} className="group grid md:grid-cols-2 gap-6 rounded-2xl border border-border bg-card overflow-hidden card-hover">
                <div className="h-64 md:h-auto overflow-hidden">
                  <img src={blogs[0].image} alt={blogs[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="text-primary text-xs font-medium tracking-widest uppercase mb-3">{blogs[0].category}</span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-3 group-hover:text-primary transition-colors">{blogs[0].title}</h2>
                  <p className="text-muted-foreground mb-4">{blogs[0].excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" /> {blogs[0].readTime} min read
                    <span className="mx-2">·</span>
                    {blogs[0].date}
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          )}

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.slice(1).map((blog, i) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/blog/${blog.slug}`} className="group block rounded-2xl overflow-hidden border border-border bg-card card-hover">
                  <div className="h-48 overflow-hidden">
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                    <div className="absolute top-3 left-3" />
                  </div>
                  <div className="p-5">
                    <span className="text-primary text-xs font-medium tracking-widest uppercase">{blog.category}</span>
                    <h3 className="text-lg font-serif font-bold mt-2 mb-2 group-hover:text-primary transition-colors line-clamp-2">{blog.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{blog.excerpt}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" /> {blog.readTime} min read
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppCTA />
    <LoginModal />
    <InquiryDrawer />
  </div>
);

export default Blog;
