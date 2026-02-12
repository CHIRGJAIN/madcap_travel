import { useParams, Link } from "react-router-dom";
import { ChevronRight, Clock, ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppCTA from "@/components/shared/WhatsAppCTA";
import LoginModal from "@/components/shared/LoginModal";
import InquiryDrawer from "@/components/shared/InquiryDrawer";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { blogs } from "@/data/mock";

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const blog = blogs.find(b => b.slug === slug);

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif mb-4">Post not found</h1>
          <Link to="/blog" className="text-primary">← Back to blog</Link>
        </div>
      </div>
    );
  }

  const related = blogs.filter(b => b.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-20">
        <article className="py-12">
          <div className="container-luxury max-w-3xl">
            <AnimatedSection>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link to="/blog" className="hover:text-primary transition-colors flex items-center gap-1">
                  <ArrowLeft className="h-3.5 w-3.5" /> Blog
                </Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground truncate">{blog.title}</span>
              </div>

              <span className="text-primary text-xs font-medium tracking-widest uppercase">{blog.category}</span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mt-2 mb-4">{blog.title}</h1>
              <div className="flex items-center gap-3 text-sm text-muted-foreground mb-8">
                <div className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {blog.readTime} min read</div>
                <span>·</span>
                <span>{blog.date}</span>
              </div>
            </AnimatedSection>

            <div className="rounded-2xl overflow-hidden mb-10">
              <img src={blog.image} alt={blog.title} className="w-full h-64 sm:h-80 object-cover" />
            </div>

            <div className="prose prose-invert max-w-none">
              {blog.content.split("\n\n").map((para, i) => {
                if (para.startsWith("## ")) {
                  return <h2 key={i} className="text-2xl font-serif font-bold mt-8 mb-4">{para.replace("## ", "")}</h2>;
                }
                return <p key={i} className="text-muted-foreground leading-relaxed mb-4">{para}</p>;
              })}
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="py-12 border-t border-border/50">
            <div className="container-luxury max-w-3xl">
              <h2 className="text-2xl font-serif font-bold mb-6">Related <span className="text-gradient-gold">Posts</span></h2>
              <div className="grid gap-4">
                {related.map(r => (
                  <Link key={r.id} to={`/blog/${r.slug}`} className="flex gap-4 p-4 rounded-xl border border-border bg-card hover:bg-muted/50 transition-colors">
                    <img src={r.image} alt={r.title} className="w-20 h-20 rounded-lg object-cover shrink-0" />
                    <div>
                      <h3 className="font-serif font-bold hover:text-primary transition-colors">{r.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{r.readTime} min read · {r.category}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <WhatsAppCTA />
      <LoginModal />
      <InquiryDrawer />
    </div>
  );
};

export default BlogDetail;
