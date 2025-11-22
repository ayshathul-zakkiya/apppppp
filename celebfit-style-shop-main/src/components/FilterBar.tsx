import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, SlidersHorizontal } from "lucide-react";

interface FilterBarProps {
  selectedCelebrity: string;
  selectedOccasion: string;
  sortBy: string;
  onCelebrityChange: (value: string) => void;
  onOccasionChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

const FilterBar = ({
  selectedCelebrity,
  selectedOccasion,
  sortBy,
  onCelebrityChange,
  onOccasionChange,
  onSortChange,
}: FilterBarProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 bg-secondary/30 rounded-lg backdrop-blur animate-fade-in">
      <div className="flex items-center gap-2 text-sm font-medium">
        <SlidersHorizontal className="h-4 w-4 text-gold" />
        <span>Filter & Sort</span>
      </div>
      
      <div className="flex flex-wrap gap-3 w-full sm:w-auto">
        {/* Celebrity Filter */}
        <Select value={selectedCelebrity} onValueChange={onCelebrityChange}>
          <SelectTrigger className="w-full sm:w-[180px] transition-smooth">
            <Filter className="h-4 w-4 mr-2 text-gold" />
            <SelectValue placeholder="All Celebrities" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Celebrities</SelectItem>
            <SelectItem value="Zendaya">Zendaya</SelectItem>
            <SelectItem value="Kylie Jenner">Kylie Jenner</SelectItem>
            <SelectItem value="Harry Styles">Harry Styles</SelectItem>
            <SelectItem value="Timothée Chalamet">Timothée Chalamet</SelectItem>
            <SelectItem value="Emma Stone">Emma Stone</SelectItem>
            <SelectItem value="Rihanna">Rihanna</SelectItem>
            <SelectItem value="Kendall Jenner">Kendall Jenner</SelectItem>
          </SelectContent>
        </Select>

        {/* Occasion Filter */}
        <Select value={selectedOccasion} onValueChange={onOccasionChange}>
          <SelectTrigger className="w-full sm:w-[180px] transition-smooth">
            <SelectValue placeholder="All Occasions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Occasions</SelectItem>
            <SelectItem value="Red Carpet">Red Carpet</SelectItem>
            <SelectItem value="Street Style">Street Style</SelectItem>
            <SelectItem value="Met Gala">Met Gala</SelectItem>
            <SelectItem value="Fashion Event">Fashion Event</SelectItem>
            <SelectItem value="Off-Duty">Off-Duty</SelectItem>
            <SelectItem value="Evening Event">Evening Event</SelectItem>
            <SelectItem value="Gala">Gala</SelectItem>
          </SelectContent>
        </Select>

        {/* Sort By */}
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-full sm:w-[180px] transition-smooth">
            <SelectValue placeholder="Sort By" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Most Popular</SelectItem>
            <SelectItem value="recent">Most Recent</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default FilterBar;
