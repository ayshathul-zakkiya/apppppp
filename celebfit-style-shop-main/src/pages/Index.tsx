import { Link } from "react-router-dom";
import Header from "@/components/Header";
import OutfitCard from "@/components/OutfitCard";
import FilterBar from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-celeb.jpg";
import { outfits } from "@/data/outfits";
import { useState, useMemo } from "react";

const Index = () => {
  const [selectedCelebrity, setSelectedCelebrity] = useState("all");
  const [selectedOccasion, setSelectedOccasion] = useState("all");
  const [sortBy, setSortBy] = useState("popular");

  const filteredAndSortedOutfits = useMemo(() => {
    let filtered = [...outfits];

    // Filter by celebrity
    if (selectedCelebrity !== "all") {
      filtered = filtered.filter((outfit) => outfit.celebrity === selectedCelebrity);
    }

    // Filter by occasion
    if (selectedOccasion !== "all") {
      filtered = filtered.filter((outfit) => outfit.occasion === selectedOccasion);
    }

    // Sort
    switch (sortBy) {
      case "recent":
        filtered = [...filtered].reverse();
        break;
      case "price-low":
        filtered.sort((a, b) => {
          const priceA = parseInt(a.price.replace(/[$,]/g, ""));
          const priceB = parseInt(b.price.replace(/[$,]/g, ""));
          return priceA - priceB;
        });
        break;
      case "price-high":
        filtered.sort((a, b) => {
          const priceA = parseInt(a.price.replace(/[$,]/g, ""));
          const priceB = parseInt(b.price.replace(/[$,]/g, ""));
          return priceB - priceA;
        });
        break;
      default:
        // Keep original order (popular)
        break;
    }

    return filtered;
  }, [selectedCelebrity, selectedOccasion, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Celebrity Fashion"
            className="w-full h-full object-cover animate-scale-in"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center space-y-6 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="h-6 w-6 text-gold animate-pulse" />
            <span className="text-gold uppercase tracking-widest text-sm font-semibold">Trending Now</span>
            <Sparkles className="h-6 w-6 text-gold animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-background">
            Dress Like
            <span className="block mt-2 gradient-gold bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]">
              Your Favorite Stars
            </span>
          </h1>
          <p className="text-lg md:text-xl text-background/90 max-w-2xl mx-auto">
            Shop celebrity-inspired outfits. Get the same iconic looks worn by Hollywood's biggest names.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button variant="hero" size="xl" asChild className="group">
              <a href="#outfits">
                Explore Outfits
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="luxury" size="xl" asChild>
              <a href="#outfits">Browse Collection</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-12 bg-secondary/30 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-4 animate-fade-in">
            <TrendingUp className="h-5 w-5 text-gold" />
            <p className="text-sm md:text-base text-muted-foreground uppercase tracking-widest text-center">
              As Seen On The Red Carpet • Fashion Week • Award Shows • Street Style
            </p>
          </div>
        </div>
      </section>

      {/* Outfits Gallery */}
      <section id="outfits" className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Iconic Celebrity Looks
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Curated outfits inspired by the most memorable celebrity moments
            </p>
          </div>

          {/* Filter Bar */}
          <div className="mb-8">
            <FilterBar
              selectedCelebrity={selectedCelebrity}
              selectedOccasion={selectedOccasion}
              sortBy={sortBy}
              onCelebrityChange={setSelectedCelebrity}
              onOccasionChange={setSelectedOccasion}
              onSortChange={setSortBy}
            />
          </div>

          {/* Results Count */}
          <div className="mb-6 text-center">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-gold">{filteredAndSortedOutfits.length}</span> outfits
            </p>
          </div>

          {/* Outfits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredAndSortedOutfits.map((outfit, index) => (
              <div
                key={outfit.id}
                className="animate-fade-in"
                style={{ animationDelay: `${(index % 6) * 0.1}s` }}
              >
                <OutfitCard {...outfit} />
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredAndSortedOutfits.length === 0 && (
            <div className="text-center py-20 animate-fade-in">
              <p className="text-2xl font-semibold text-muted-foreground mb-2">No outfits found</p>
              <p className="text-muted-foreground mb-6">Try adjusting your filters</p>
              <Button
                variant="hero"
                onClick={() => {
                  setSelectedCelebrity("all");
                  setSelectedOccasion("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-light rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        <div className="container mx-auto px-4 text-center space-y-6 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
            Join the Fashion Revolution
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">
            Get exclusive access to celebrity style alerts and be the first to shop new looks
          </p>
          <Button variant="hero" size="xl" className="animate-scale-in">
            Sign Up for Updates
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6">
            <h3 className="text-xl font-bold">
              <span className="gradient-gold bg-clip-text text-transparent">celeb</span>
              <span className="text-foreground">Fit</span>
            </h3>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 celebFit. All rights reserved. • Privacy Policy • Terms of Service
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
