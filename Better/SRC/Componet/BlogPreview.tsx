import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

const posts = [
  {
    title: "The Future of Renewable Energy",
    excerpt: "Exploring innovative solar and wind solutions that are reshaping our energy landscape.",
    date: "October 12, 2025",
    image: blog1,
  },
  {
    title: "Building Resilient Communities",
    excerpt: "How grassroots initiatives are creating lasting change in neighborhoods worldwide.",
    date: "October 8, 2025",
    image: blog2,
  },
  {
    title: "Growing Tomorrow, Today",
    excerpt: "Urban farming projects bringing fresh food and green spaces to city dwellers.",
    date: "October 5, 2025",
    image: blog3,
  },
];

const BlogPreview = () => {
  const { toast } = useToast();

  const handleReadMore = (title: string) => {
    toast({
      title: "Coming Soon! 📖",
      description: `"${title}" will be available to read soon.`,
    });
  };

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Latest Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Updates, insights, and inspiration from our journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <Card
              key={index}
              className="border-2 hover:border-primary/50 transition-all duration-500 hover:shadow-glow hover:-translate-y-2 animate-scale-in overflow-hidden group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={`Featured image for ${post.title}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <CardTitle className="text-2xl group-hover:text-primary transition-colors duration-300">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed mb-4">
                  {post.excerpt}
                </CardDescription>
                <Button
                  variant="ghost"
                  onClick={() => handleReadMore(post.title)}
                  className="group/btn p-0 h-auto font-semibold hover:bg-transparent"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
