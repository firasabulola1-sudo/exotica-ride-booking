import { Link, useLocation } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const location = useLocation();
  
  const isBookingFlow = ["/cars", "/rider-info"].includes(location.pathname);
  const isPaymentPage = location.pathname === "/payment";
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-wider">
          EXOTICA
        </Link>
        
        <div className="flex items-center gap-8">
          <NavLink 
            to="/" 
            className="text-foreground/60 hover:text-foreground transition-colors relative pb-1"
            activeClassName="text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
          >
            Home
          </NavLink>
          
          <span 
            className={cn(
              "text-foreground/60 transition-colors relative pb-1 cursor-default",
              isBookingFlow && "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
            )}
          >
            Book a Trip
          </span>
          
          <NavLink 
            to="/payment"
            className="text-foreground/60 hover:text-foreground transition-colors relative pb-1"
            activeClassName="text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
          >
            Payment
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
