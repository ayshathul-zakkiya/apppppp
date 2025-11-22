import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Heart, ShoppingCart, Share2, Star } from "lucide-react";
import { outfits } from "@/data/outfits";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const OutfitDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const outfit = outfits.find((o) => o.id === Number(id));
  const [isLiked, setIsLiked] = useState(false);
  const [rating] = useState((Math.random() * 1 + 4).toFixed(1));
  const [selectedSize, setSelectedSize] = useState("M");

  if (!outfit) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Outfit Not Found</h1>
          <Button variant="hero" asChild>
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    toast({
      title: "Added to Cart!",
      description: `${outfit.title} has been added to your shopping cart.`,
    });
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    toast({
      title: isLiked ? "Removed from favorites" : "Added to favorites!",
      description: isLiked ? "Removed from your wishlist" : `${outfit.title} saved to your favorites.`,
    });
  };

  const handleShare = () => {
    toast({
      title: "Link Copied!",
      description: "Outfit link copied to clipboard.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6 group">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Gallery
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Section */}
          <div className="animate-fade-in">
            <div className="aspect-square rounded-sm overflow-hidden shadow-luxury sticky top-24 group">
              <img
                src={outfit.image}
                alt={outfit.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            {/* Badge and Rating */}
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-gold/10 text-gold text-xs font-semibold uppercase tracking-wider rounded-full">
                {outfit.occasion}
              </span>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-gold text-gold" />
                <span className="font-semibold">{rating}</span>
                <span className="text-sm text-muted-foreground">(128 reviews)</span>
              </div>
            </div>

            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
                {outfit.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-4">
                Worn by <span className="text-gold font-semibold">{outfit.celebrity}</span>
              </p>
              <p className="text-3xl font-bold text-foreground">{outfit.price}</p>
            </div>

            <p className="text-muted-foreground leading-relaxed text-lg">{outfit.description}</p>

            {/* Size Selection */}
            <div className="space-y-3">
              <label className="text-sm font-semibold">Select Size</label>
              <div className="flex gap-2">
                {["XS", "S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-md border-2 font-semibold transition-all ${
                      selectedSize === size
                        ? "border-gold bg-gold text-accent-foreground scale-105"
                        : "border-border hover:border-gold"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button 
                variant="hero" 
                size="lg" 
                className="flex-1 group" 
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                Add to Cart
              </Button>
              <Button 
                variant={isLiked ? "default" : "outline"} 
                size="lg"
                onClick={handleLike}
                className="group"
              >
                <Heart className={`h-5 w-5 group-hover:scale-110 transition-transform ${isLiked ? 'fill-current' : ''}`} />
              </Button>
              <Button variant="outline" size="lg" onClick={handleShare} className="group">
                <Share2 className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              </Button>
            </div>

            {/* Individual Items */}
            <Card className="p-6 bg-secondary/50 shadow-elegant">
              <h2 className="text-xl font-bold mb-4">Shop Individual Pieces</h2>
              <div className="space-y-4">
                {outfit.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between pb-4 border-b border-border last:border-0 group hover:bg-background/50 p-2 rounded transition-all"
                  >
                    <div>
                      <h3 className="font-semibold group-hover:text-gold transition-colors">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.price}</p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={handleAddToCart}
                      className="group-hover:border-gold transition-colors"
                    >
                      Add
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Styling Tips */}
            <Card className="p-6 gradient-gold animate-shimmer bg-[length:200%_100%]">
              <h2 className="text-xl font-bold text-accent-foreground mb-2">Styling Tip</h2>
              <p className="text-accent-foreground/90">
                This look works best when you maintain the balance between casual and elevated pieces.
                The key is confidence and making it your own!
              </p>
            </Card>
          </div>
        </div>

        {/* Related Outfits */}
        <section className="mt-20 mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">More Celebrity Looks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {outfits
              .filter((o) => o.id !== outfit.id)
              .slice(0, 3)
              .map((relatedOutfit, index) => (
                <Link
                  key={relatedOutfit.id}
                  to={`/outfit/${relatedOutfit.id}`}
                  className="group block animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-square rounded-sm overflow-hidden mb-3 shadow-elegant group-hover:shadow-luxury transition-all duration-500">
                    <img
                      src={relatedOutfit.image}
                      alt={relatedOutfit.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="font-semibold group-hover:text-gold transition-colors">{relatedOutfit.title}</h3>
                  <p className="text-sm text-gold">{relatedOutfit.celebrity}</p>
                  <p className="text-sm text-muted-foreground mt-1">{relatedOutfit.price}</p>
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default OutfitDetail;
