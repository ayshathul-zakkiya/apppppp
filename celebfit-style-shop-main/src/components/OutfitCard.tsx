import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Eye, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface OutfitCardProps {
  id: number;
  image: string;
  title: string;
  celebrity: string;
  occasion: string;
  price?: string;
}

const OutfitCard = ({ id, image, title, celebrity, occasion, price }: OutfitCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(Math.floor(Math.random() * 500) + 100);
  const [isHovered, setIsHovered] = useState(false);
  const { toast } = useToast();

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
      toast({
        title: "Added to favorites!",
        description: `${title} saved to your favorites.`,
      });
    }
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toast({
      title: "Added to cart!",
      description: `${title} has been added to your cart.`,
    });
  };

  return (
    <Link 
      to={`/outfit/${id}`} 
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden bg-card rounded-sm shadow-elegant hover:shadow-luxury transition-all duration-500 transform hover:-translate-y-2">
        {/* Image Container */}
        <div className="aspect-square overflow-hidden relative">
          <img
            src={image}
            alt={title}
            className={`w-full h-full object-cover transition-all duration-700 ${
              isHovered ? 'scale-110 brightness-90' : 'scale-100'
            }`}
          />
          
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />
          
          {/* Top Action Buttons */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <Button
              variant="ghost"
              size="icon"
              className={`bg-background/90 backdrop-blur hover:bg-background transition-all duration-300 ${
                isHovered ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
              }`}
              style={{ transitionDelay: '0ms' }}
              onClick={handleLike}
            >
              <Heart className={`h-4 w-4 transition-colors ${isLiked ? 'fill-rose text-rose' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`bg-background/90 backdrop-blur hover:bg-background transition-all duration-300 ${
                isHovered ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
              }`}
              style={{ transitionDelay: '50ms' }}
              onClick={handleQuickAdd}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>

          {/* Likes Counter */}
          <div className="absolute top-4 left-4 bg-background/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 animate-fade-in">
            <Heart className={`h-3 w-3 ${isLiked ? 'fill-rose text-rose' : 'text-muted-foreground'}`} />
            <span className="text-xs font-semibold">{likes}</span>
          </div>
          
          {/* Bottom Info on Hover */}
          <div className={`absolute bottom-0 left-0 right-0 p-6 transform transition-all duration-500 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-primary-foreground/80 text-xs uppercase tracking-wider">{occasion}</span>
              {price && (
                <span className="text-gold font-bold text-lg">{price}</span>
              )}
            </div>
            <Button variant="hero" size="sm" className="w-full" onClick={handleQuickAdd}>
              <Eye className="mr-2 h-4 w-4" />
              View Outfit
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="font-semibold text-foreground leading-tight line-clamp-1 group-hover:text-gold transition-colors">
                {title}
              </h3>
              <p className="text-sm text-gold font-medium">{celebrity}</p>
            </div>
          </div>
          
          {/* Tags */}
          <div className="flex gap-1">
            <span className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground">
              {occasion}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default OutfitCard;
