import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { blogs } from "./Blogs";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

const BlogDetail = () => {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <PageLayout title="Blog Not Found">
        <div className="container-custom py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">
            The blog you are looking for does not exist.
          </h2>
          <Button asChild>
            <Link to="/blogs">Back to Blogs</Link>
          </Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={blog.title} subtitle={`${blog.author} • ${blog.date}`}>
      <Helmet>
        <title>{blog.title} | Wonder Mega City Blogs</title>
        <meta name="description" content={blog.excerpt} />
      </Helmet>
      <div className="container-custom py-12 px-4 max-w-4xl">
        <Button
          asChild
          variant="ghost"
          className="mb-8 hover:bg-transparent px-0"
        >
          <Link
            to="/blogs"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Blogs
          </Link>
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden mb-10 shadow-xl border border-border">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center text-sm text-muted-foreground mb-8 gap-6 border-b border-border pb-6">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              {blog.date}
            </span>
            <span className="flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              {blog.author}
            </span>
          </div>

          <article className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-bold prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground">
            {blog.content ? (
              <div className="whitespace-pre-wrap leading-relaxed">
                {/* 
                  Simple custom renderer for basic markdown-like content.
                  Using whitespace-pre-wrap to handle newlines from the string.
                  For a real project, consider using a markdown parser like react-markdown.
                */}
                <div
                  dangerouslySetInnerHTML={{
                    __html: blog.content
                      .replace(/^---$/gim, '<hr class="my-6 border-border" />')
                      .replace(
                        /^### (.*$)/gim,
                        '<h3 class="text-2xl font-bold mt-6 mb-3 text-foreground">$1</h3>',
                      )
                      .replace(
                        /^\d\. (.*$)/gim,
                        '<h2 class="text-xl font-bold mt-8 mb-4 text-foreground">$1</h2>',
                      )
                      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                      .replace(
                        /^\* (.*$)/gim,
                        '<li class="ml-4 list-disc mb-2">$1</li>',
                      )
                      .replace(
                        /<a href="(.*?)">(.*?)<\/a>/gim,
                        '<a href="$1" class="text-primary hover:underline font-semibold">$2</a>',
                      ),
                  }}
                />
              </div>
            ) : (
              <p>Content coming soon...</p>
            )}
          </article>

          <div className="mt-16 pt-8 border-t border-border flex justify-between items-center">
            <div className="flex gap-4">{/* Social Share Placeholders */}</div>
            <Button asChild>
              <Link to="/contact">Discuss this with Us</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
};

export default BlogDetail;
