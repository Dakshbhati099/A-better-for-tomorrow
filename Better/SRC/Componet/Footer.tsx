import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 border-t">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
              Better Tomorrow
            </h3>
            <p className="text-sm text-muted-foreground">
              Creating sustainable solutions for future generations
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            Made with <Heart className="h-4 w-4 text-accent fill-accent" /> for our planet
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2025 Better Tomorrow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
