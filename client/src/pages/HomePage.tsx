import { Smartphone, Shirt, Cog, Zap, Package, Wrench } from "lucide-react";
import { useLocation } from "wouter";
import PromoBanner from "@/components/PromoBanner";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import SupplierCard from "@/components/SupplierCard";
import TradeInsights from "@/components/TradeInsights";
import CountdownTimer from "@/components/CountdownTimer";
import { products, suppliers } from "@shared/data";
import banner1 from '@assets/generated_images/Industrial_warehouse_banner_image_536b3d59.png';
import banner2 from '@assets/generated_images/Electronics_manufacturing_facility_banner_7effa499.png';

export default function HomePage() {
  const [, setLocation] = useLocation();

  const banners = [
    { id: '1', image: banner1, title: 'Global Trade Solutions', subtitle: 'Connect with verified suppliers worldwide', cta: 'Explore Now' },
    { id: '2', image: banner2, title: 'Electronics & Tech', subtitle: 'Latest innovations in manufacturing', cta: 'View Products' },
  ];

  const categories = [
    { icon: Smartphone, name: 'Electronics', count: 15420 },
    { icon: Shirt, name: 'Textiles & Apparel', count: 8930 },
    { icon: Cog, name: 'Machinery', count: 5210 },
    { icon: Zap, name: 'Electrical', count: 12340 },
    { icon: Package, name: 'Packaging', count: 4560 },
    { icon: Wrench, name: 'Tools & Hardware', count: 7890 },
  ];

  const trendingProducts = products.slice(0, 4);

  const flashDealEnd = new Date(Date.now() + 3 * 60 * 60 * 1000 + 25 * 60 * 1000);

  return (
    <div className="pb-20" data-testid="page-home">
      <div className="px-4 py-6 space-y-6">
        <PromoBanner 
          banners={banners} 
          onBannerClick={(b) => {
            console.log('Banner:', b.title);
            setLocation('/search');
          }} 
        />

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Browse Categories</h2>
            <button 
              className="text-sm text-primary font-medium"
              onClick={() => setLocation('/categories')}
              data-testid="link-all-categories"
            >
              View All
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
            {categories.map((cat, idx) => (
              <div key={idx} className="snap-start">
                <CategoryCard 
                  {...cat} 
                  onClick={() => {
                    console.log('Category:', cat.name);
                    setLocation(`/category/${encodeURIComponent(cat.name)}`);
                  }} 
                />
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold">Flash Deals</h2>
              <p className="text-sm text-muted-foreground">Limited time offers</p>
            </div>
            <CountdownTimer endTime={flashDealEnd} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {trendingProducts.slice(0, 2).map((product) => (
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
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">Recommended For You</h2>
          <div className="grid grid-cols-2 gap-3">
            {trendingProducts.map((product) => (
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
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">Verified Suppliers</h2>
          <div className="space-y-3">
            {suppliers.map((supplier) => (
              <SupplierCard
                key={supplier.id}
                {...supplier}
                onMessage={() => {
                  console.log('Message:', supplier.name);
                  setLocation('/messages');
                }}
                onViewStore={() => setLocation(`/supplier/${supplier.id}`)}
              />
            ))}
          </div>
        </section>

        <TradeInsights />

        <section>
          <h2 className="text-xl font-bold mb-4">Recently Viewed</h2>
          <div className="grid grid-cols-2 gap-3">
            {[trendingProducts[2], trendingProducts[3]].map((product) => (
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
        </section>
      </div>
    </div>
  );
}
