import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-wider">
          EXOTICA
        </Link>
        
        <div className="flex items-center gap-8">
          <Link to="/" className="text-foreground/80 hover:text-foreground transition-colors">
            Home
          </Link>
          <Link to="/" className="text-foreground/80 hover:text-foreground transition-colors">
            Book a Trip
          </Link>
          <Button variant="outline" className="border-luxury-purple text-luxury-purple hover:bg-luxury-purple hover:text-white">
            Log in
          </Button>
        </div>
      </div>
    </nav>
  );
}
