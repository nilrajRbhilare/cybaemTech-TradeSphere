import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CategoryCard from "@/components/CategoryCard";
import { useState } from "react";
import { useLocation } from "wouter";
import { 
  Smartphone, Shirt, Cog, Zap, Package, Wrench, 
  Laptop, Home, Car, Paintbrush, Watch, Camera,
  Headphones, Lightbulb, Monitor, Cpu
} from "lucide-react";

export default function CategoriesPage() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { icon: Smartphone, name: 'Electronics & Technology', count: 15420, subcategories: ['Mobile Phones', 'Tablets', 'Accessories'] },
    { icon: Shirt, name: 'Textiles & Apparel', count: 8930, subcategories: ['Clothing', 'Fabric', 'Home Textiles'] },
    { icon: Cog, name: 'Machinery & Equipment', count: 5210, subcategories: ['Industrial', 'Construction', 'Agricultural'] },
    { icon: Zap, name: 'Electrical & Lighting', count: 12340, subcategories: ['LED Lights', 'Power Supply', 'Cables'] },
    { icon: Package, name: 'Packaging & Printing', count: 4560, subcategories: ['Boxes', 'Labels', 'Bags'] },
    { icon: Wrench, name: 'Tools & Hardware', count: 7890, subcategories: ['Hand Tools', 'Power Tools', 'Fasteners'] },
    { icon: Laptop, name: 'Computer & Office', count: 9870, subcategories: ['Laptops', 'Printers', 'Office Supplies'] },
    { icon: Home, name: 'Home & Garden', count: 6540, subcategories: ['Furniture', 'Decor', 'Kitchen'] },
    { icon: Car, name: 'Automotive & Motorcycle', count: 5670, subcategories: ['Parts', 'Accessories', 'Tools'] },
    { icon: Paintbrush, name: 'Arts & Crafts', count: 3210, subcategories: ['Supplies', 'DIY', 'Hobby'] },
    { icon: Watch, name: 'Fashion Accessories', count: 8760, subcategories: ['Watches', 'Jewelry', 'Bags'] },
    { icon: Camera, name: 'Photography & Video', count: 4320, subcategories: ['Cameras', 'Lenses', 'Studio Equipment'] },
    { icon: Headphones, name: 'Audio & Video', count: 6540, subcategories: ['Speakers', 'Headphones', 'Microphones'] },
    { icon: Lightbulb, name: 'Smart Home', count: 5430, subcategories: ['IoT Devices', 'Security', 'Automation'] },
    { icon: Monitor, name: 'Displays & Screens', count: 4210, subcategories: ['Monitors', 'TVs', 'Digital Signage'] },
    { icon: Cpu, name: 'Components & Parts', count: 7650, subcategories: ['PCB', 'Semiconductors', 'Connectors'] },
  ];

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-20" data-testid="page-categories">
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="flex items-center gap-3 p-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation('/')} data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">All Categories</h1>
        </div>
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-categories"
            />
          </div>
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-4">
          {filteredCategories.length} categories found
        </p>
        <div className="grid grid-cols-2 gap-4">
          {filteredCategories.map((cat, idx) => (
            <CategoryCard
              key={idx}
              {...cat}
              onClick={() => {
                console.log('Category clicked:', cat.name);
                setLocation(`/category/${encodeURIComponent(cat.name)}`);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
