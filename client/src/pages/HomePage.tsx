import { Smartphone, Shirt, Cog, Zap, Package, Wrench } from "lucide-react";
import { useLocation } from "wouter";
import PromoBanner from "@/components/PromoBanner";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import SupplierCard from "@/components/SupplierCard";
import TradeInsights from "@/components/TradeInsights";
import CountdownTimer from "@/components/CountdownTimer";
import banner1 from '@assets/generated_images/Industrial_warehouse_banner_image_536b3d59.png';
import banner2 from '@assets/generated_images/Electronics_manufacturing_facility_banner_7effa499.png';
import speaker from '@assets/generated_images/Bluetooth_speaker_product_photo_f06e4717.png';
import led from '@assets/generated_images/LED_lighting_products_photo_b8ecdcd3.png';
import machinery from '@assets/generated_images/Industrial_machinery_parts_photo_4bbcc516.png';
import camera from '@assets/generated_images/Security_camera_product_photo_7c5a8a0c.png';
import textile from '@assets/generated_images/Textile_fabric_rolls_photo_0801b26f.png';
import scooter from '@assets/generated_images/Electric_scooter_product_photo_bee04b4d.png';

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

  const trendingProducts = [
    { id: '1', image: speaker, name: 'Wireless Bluetooth Speaker Premium Quality', price: { min: 15.50, max: 22.00 }, moq: 100, supplier: { name: 'Tech Electronics Co.', verified: true }, rating: 4.8, orders: 2450 },
    { id: '2', image: led, name: 'LED Light Panel Commercial Grade', price: { min: 8.99, max: 12.50 }, moq: 200, supplier: { name: 'Bright Future Lighting', gold: true }, rating: 4.6, orders: 1820 },
    { id: '3', image: machinery, name: 'Industrial Machinery Parts Set', price: { min: 45.00, max: 68.00 }, moq: 50, supplier: { name: 'Precision Manufacturing Ltd', verified: true }, rating: 4.9, orders: 890 },
    { id: '4', image: camera, name: 'Smart Security Camera System', price: { min: 28.00, max: 35.00 }, moq: 100, supplier: { name: 'SecureVision Tech', gold: true }, rating: 4.7, orders: 3200 },
  ];

  const suppliers = [
    { id: '1', name: 'Global Tech Manufacturing Ltd', location: 'Shenzhen, China', verified: true, gold: true, products: 1250, responseRate: 98 },
    { id: '2', name: 'Premium Textiles International', location: 'Mumbai, India', verified: true, premium: true, products: 890, responseRate: 95 },
  ];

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
                    setLocation('/search');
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
                {...product} 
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
                {...product} 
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
                onViewStore={() => console.log('Store:', supplier.name)}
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
                {...product} 
                onClick={() => setLocation(`/product/${product.id}`)} 
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
