import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

interface FilterState {
  category?: string;
  country?: string;
  supplierType?: string;
  priceRange: [number, number];
  moq?: string;
}

export default function SearchFilters() {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
  });
  const [isOpen, setIsOpen] = useState(false);

  const activeFiltersCount = Object.entries(filters).filter(([key, value]) => {
    if (key === 'priceRange') return value[0] > 0 || value[1] < 1000;
    return value !== undefined;
  }).length;

  const clearFilters = () => {
    setFilters({ priceRange: [0, 1000] });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative" data-testid="button-filters">
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          Filters
          {activeFiltersCount > 0 && (
            <Badge className="ml-2 h-5 w-5 flex items-center justify-center p-0 bg-primary text-primary-foreground">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[80vh]">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle>Filter Products</SheetTitle>
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters} data-testid="button-clear-filters">
                Clear All
              </Button>
            )}
          </div>
          <SheetDescription>Refine your search results</SheetDescription>
        </SheetHeader>
        
        <div className="space-y-6 mt-6">
          <div>
            <Label>Category</Label>
            <Select value={filters.category} onValueChange={(value) => setFilters({ ...filters, category: value })}>
              <SelectTrigger className="mt-2" data-testid="select-category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="textiles">Textiles</SelectItem>
                <SelectItem value="machinery">Machinery</SelectItem>
                <SelectItem value="automotive">Automotive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Country</Label>
            <Select value={filters.country} onValueChange={(value) => setFilters({ ...filters, country: value })}>
              <SelectTrigger className="mt-2" data-testid="select-country">
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="china">China</SelectItem>
                <SelectItem value="india">India</SelectItem>
                <SelectItem value="usa">United States</SelectItem>
                <SelectItem value="germany">Germany</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Supplier Type</Label>
            <Select value={filters.supplierType} onValueChange={(value) => setFilters({ ...filters, supplierType: value })}>
              <SelectTrigger className="mt-2" data-testid="select-supplier-type">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="gold">Gold Supplier</SelectItem>
                <SelectItem value="premium">Premium</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Price Range (USD)</Label>
            <div className="mt-4">
              <Slider
                value={filters.priceRange}
                onValueChange={(value) => setFilters({ ...filters, priceRange: value as [number, number] })}
                max={1000}
                step={10}
                className="mb-2"
                data-testid="slider-price"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>${filters.priceRange[0]}</span>
                <span>${filters.priceRange[1]}</span>
              </div>
            </div>
          </div>

          <div>
            <Label>Minimum Order Quantity</Label>
            <Select value={filters.moq} onValueChange={(value) => setFilters({ ...filters, moq: value })}>
              <SelectTrigger className="mt-2" data-testid="select-moq">
                <SelectValue placeholder="Select MOQ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-50">1-50 pieces</SelectItem>
                <SelectItem value="51-100">51-100 pieces</SelectItem>
                <SelectItem value="101-500">101-500 pieces</SelectItem>
                <SelectItem value="500+">500+ pieces</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-card">
          <Button className="w-full" onClick={() => { console.log('Apply filters:', filters); setIsOpen(false); }} data-testid="button-apply-filters">
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
