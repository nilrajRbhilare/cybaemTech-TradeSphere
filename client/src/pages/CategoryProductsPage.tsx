import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { useLocation, useParams } from "wouter";
import { getProductsByCategory } from "@shared/data";

export default function CategoryProductsPage() {
  const params = useParams();
  const category = decodeURIComponent(params.category || "");
  const [, setLocation] = useLocation();

  const categoryProducts = getProductsByCategory(category);

  return (
    <div className="min-h-screen bg-background pb-20" data-testid="page-category-products">
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="flex items-center gap-3 p-4">
          <Button variant="ghost" size="icon" onClick={() => window.history.back()} data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">{category}</h1>
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-4">
          {categoryProducts.length} products found
        </p>
        <div className="grid grid-cols-2 gap-3">
          {categoryProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              image={product.images[0]}
              name={product.name}
              price={product.price}
              moq={product.moq}
              supplier={product.supplier}
              rating={product.rating}
              orders={product.orders}
              onClick={() => setLocation(`/product/${product.id}`)}
            />
          ))}
        </div>

        {categoryProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}
