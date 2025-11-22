import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, Search, ShoppingBag } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter">
              <span className="gradient-gold bg-clip-text text-transparent">celeb</span>
              <span className="text-foreground">Fit</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-foreground hover:text-gold transition-smooth">
              NEW IN
            </Link>
            <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth">
              OUTFITS
            </Link>
            <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth">
              CELEBRITIES
            </Link>
            <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth">
              EDITORIAL
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
