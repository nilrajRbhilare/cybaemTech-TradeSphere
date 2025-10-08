import { ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SearchBar from "@/components/SearchBar";
import SearchFilters from "@/components/SearchFilters";
import ProductCard from "@/components/ProductCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useLocation } from "wouter";
import speaker from '@assets/generated_images/Bluetooth_speaker_product_photo_f06e4717.png';
import led from '@assets/generated_images/LED_lighting_products_photo_b8ecdcd3.png';
import machinery from '@assets/generated_images/Industrial_machinery_parts_photo_4bbcc516.png';
import camera from '@assets/generated_images/Security_camera_product_photo_7c5a8a0c.png';
import textile from '@assets/generated_images/Textile_fabric_rolls_photo_0801b26f.png';
import scooter from '@assets/generated_images/Electric_scooter_product_photo_bee04b4d.png';

export default function SearchPage() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("relevance");

  const searchResults = [
    { id: '1', image: speaker, name: 'Wireless Bluetooth Speaker', price: { min: 15.50, max: 22.00 }, moq: 100, supplier: { name: 'Tech Electronics Co.', verified: true }, rating: 4.8, orders: 2450 },
    { id: '2', image: led, name: 'LED Light Panel', price: { min: 8.99, max: 12.50 }, moq: 200, supplier: { name: 'Bright Future Lighting', gold: true }, rating: 4.6, orders: 1820 },
    { id: '3', image: machinery, name: 'Industrial Machinery Parts', price: { min: 45.00, max: 68.00 }, moq: 50, supplier: { name: 'Precision Mfg', verified: true }, rating: 4.9, orders: 890 },
    { id: '4', image: camera, name: 'Security Camera System', price: { min: 28.00, max: 35.00 }, moq: 100, supplier: { name: 'SecureVision Tech', gold: true }, rating: 4.7, orders: 3200 },
    { id: '5', image: textile, name: 'Premium Textile Fabric Rolls', price: { min: 12.50, max: 18.00 }, moq: 500, supplier: { name: 'Global Textiles', verified: true }, rating: 4.5, orders: 1560 },
    { id: '6', image: scooter, name: 'Electric Scooter', price: { min: 320.00, max: 450.00 }, moq: 10, supplier: { name: 'EcoRide Manufacturing', gold: true }, rating: 4.8, orders: 670 },
  ];

  const recentSearches = ['bluetooth speakers', 'LED lights', 'industrial parts'];
  const suggestedKeywords = ['wireless', 'premium quality', 'wholesale'];

  return (
    <div className="flex flex-col h-screen" data-testid="page-search">
      <div className="sticky top-0 z-50 bg-background border-b">
        <div className="flex items-center gap-3 p-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation('/')} data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onVoiceSearch={() => console.log('Voice search')}
              onImageSearch={() => console.log('Image search')}
              onSearch={() => console.log('Search:', searchQuery)}
            />
          </div>
        </div>

        {searchQuery === "" && (
          <div className="px-4 pb-4 space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Recent Searches</p>
              <div className="flex gap-2 flex-wrap">
                {recentSearches.map((term, idx) => (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="cursor-pointer hover-elevate"
                    onClick={() => setSearchQuery(term)}
                    data-testid={`recent-${idx}`}
                  >
                    {term}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Suggested Keywords</p>
              <div className="flex gap-2 flex-wrap">
                {suggestedKeywords.map((term, idx) => (
                  <Badge
                    key={idx}
                    className="cursor-pointer bg-primary/10 text-primary hover:bg-primary/20"
                    onClick={() => setSearchQuery(term)}
                    data-testid={`suggested-${idx}`}
                  >
                    {term}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto pb-20">
        {searchQuery !== "" && (
          <>
            <div className="sticky top-0 z-40 bg-background border-b p-4 flex items-center gap-3">
              <SearchFilters />
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[140px]" data-testid="select-sort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" className="ml-auto" data-testid="button-ai-refine">
                <Sparkles className="h-4 w-4 mr-2" />
                AI Refine
              </Button>
            </div>

            <div className="p-4">
              <p className="text-sm text-muted-foreground mb-4">
                {searchResults.length} results found
              </p>
              <div className="grid grid-cols-2 gap-3">
                {searchResults.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                    onClick={() => setLocation(`/product/${product.id}`)}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
