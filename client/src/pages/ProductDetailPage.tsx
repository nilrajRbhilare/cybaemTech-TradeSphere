import { ArrowLeft, Heart, Share2, ShoppingCart, MessageSquare, Star, MapPin, Package, Truck, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import VerifiedBadge from "@/components/VerifiedBadge";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";
import { useLocation, useParams } from "wouter";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id || "1";
  const [, setLocation] = useLocation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(100);
  const [isSaved, setIsSaved] = useState(false);

  // Mock data - in real app this would come from API
  const product = {
    id: productId,
    name: "Premium Wireless Bluetooth Speaker with HD Sound Quality",
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800',
      'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800',
    ],
    price: { min: 15.50, max: 22.00, currency: '$' },
    moq: 100,
    rating: 4.8,
    reviews: 2847,
    orders: 5420,
    supplier: {
      id: '1',
      name: 'Tech Electronics Manufacturing Co., Ltd',
      location: 'Shenzhen, Guangdong, China',
      verified: true,
      gold: true,
      responseRate: 98,
      responseTime: '< 2 hours',
      products: 1250,
    },
    specifications: [
      { label: 'Brand Name', value: 'TechSound Pro' },
      { label: 'Model Number', value: 'TS-BT500' },
      { label: 'Bluetooth Version', value: '5.0' },
      { label: 'Battery Capacity', value: '2000mAh' },
      { label: 'Playtime', value: '10-12 hours' },
      { label: 'Speaker Output', value: '20W' },
      { label: 'Waterproof Rating', value: 'IPX7' },
      { label: 'Material', value: 'ABS + Aluminum' },
    ],
    features: [
      '360° Surround Sound Technology',
      'Deep Bass Enhancement',
      'Built-in Microphone for Calls',
      'Multi-device Pairing',
      'USB-C Fast Charging',
      'LED Light Effects',
    ],
    shipping: {
      leadTime: '15-20 days',
      methods: 'Sea Freight, Air Freight, Express',
      port: 'Shenzhen Port',
    },
    certifications: ['CE', 'FCC', 'RoHS', 'ISO9001'],
    description: "Premium quality Bluetooth speaker designed for superior audio performance. Features advanced DSP technology for crystal clear sound and deep bass. Perfect for outdoor activities, home entertainment, and professional use. Durable construction with waterproof design ensures long-lasting performance in any environment.",
  };

  const relatedProducts = [
    { id: '2', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400', name: 'Portable Power Bank', price: { min: 12.50, max: 18.00 }, moq: 200, supplier: { name: 'Power Solutions Ltd', verified: true }, rating: 4.6, orders: 3200 },
    { id: '3', image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400', name: 'Wireless Earbuds Pro', price: { min: 25.00, max: 35.00 }, moq: 50, supplier: { name: 'Audio Tech Inc', gold: true }, rating: 4.9, orders: 4100 },
  ];

  const priceRange = [
    { qty: '100-499', price: 22.00 },
    { qty: '500-999', price: 18.50 },
    { qty: '1000-4999', price: 16.00 },
    { qty: '5000+', price: 15.50 },
  ];

  return (
    <div className="min-h-screen bg-background pb-20" data-testid="page-product-detail">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation('/')} data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setIsSaved(!isSaved);
                console.log('Product saved:', productId);
              }}
              data-testid="button-save-product"
            >
              <Heart className={`h-5 w-5 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => console.log('Share product')} data-testid="button-share">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => console.log('Add to cart')} data-testid="button-cart">
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Image Carousel */}
      <div className="relative aspect-square bg-card">
        <div className="relative h-full">
          <img
            src={product.images[currentImageIndex]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          
          {product.images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/20 backdrop-blur-sm text-white hover:bg-black/40"
                onClick={() => setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)}
                data-testid="button-prev-image"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/20 backdrop-blur-sm text-white hover:bg-black/40"
                onClick={() => setCurrentImageIndex((prev) => (prev + 1) % product.images.length)}
                data-testid="button-next-image"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentImageIndex ? "bg-white w-6" : "bg-white/50"
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                    data-testid={`image-dot-${index}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Image Thumbnails */}
        <div className="absolute bottom-2 left-2 right-2 flex gap-2 overflow-x-auto">
          {product.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImageIndex(idx)}
              className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                idx === currentImageIndex ? 'border-primary' : 'border-transparent opacity-50'
              }`}
              data-testid={`thumbnail-${idx}`}
            >
              <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-4">
        <div>
          <h1 className="text-xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
              <span className="font-semibold">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>
            <span className="text-sm text-muted-foreground">{product.orders.toLocaleString()} orders</span>
          </div>
          
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold text-primary">
              {product.price.currency}{product.price.min.toFixed(2)}
            </span>
            <span className="text-lg text-muted-foreground">
              - {product.price.currency}{product.price.max.toFixed(2)}
            </span>
            <span className="text-sm text-muted-foreground">/ piece</span>
          </div>

          <Card className="mb-4">
            <CardContent className="p-3">
              <p className="text-sm font-semibold mb-2">Volume Pricing</p>
              <div className="space-y-2">
                {priceRange.map((range, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{range.qty} pieces</span>
                    <span className="font-semibold">${range.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center gap-2 mb-4">
            <Package className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">MOQ: {product.moq} pieces</span>
          </div>
        </div>

        {/* Supplier Info */}
        <Card className="hover-elevate cursor-pointer" onClick={() => console.log('View supplier profile')}>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {product.supplier.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm mb-1 line-clamp-1">{product.supplier.name}</h3>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                  <MapPin className="h-3 w-3" />
                  <span>{product.supplier.location}</span>
                </div>
                <div className="flex gap-2 flex-wrap mb-3">
                  {product.supplier.verified && <VerifiedBadge type="verified" size="sm" />}
                  {product.supplier.gold && <VerifiedBadge type="gold" size="sm" />}
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <p className="text-muted-foreground">Products</p>
                    <p className="font-semibold">{product.supplier.products}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Response Rate</p>
                    <p className="font-semibold text-success">{product.supplier.responseRate}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Response Time</p>
                    <p className="font-semibold">{product.supplier.responseTime}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="details" data-testid="tab-details">Details</TabsTrigger>
            <TabsTrigger value="shipping" data-testid="tab-shipping">Shipping</TabsTrigger>
            <TabsTrigger value="supplier" data-testid="tab-supplier">Supplier</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="space-y-4 mt-4">
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-sm text-muted-foreground">{product.description}</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Specifications</h3>
              <div className="space-y-2">
                {product.specifications.map((spec, idx) => (
                  <div key={idx} className="flex justify-between py-2 border-b last:border-0">
                    <span className="text-sm text-muted-foreground">{spec.label}</span>
                    <span className="text-sm font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Certifications</h3>
              <div className="flex gap-2 flex-wrap">
                {product.certifications.map((cert, idx) => (
                  <Badge key={idx} variant="outline" className="bg-card">
                    <Shield className="h-3 w-3 mr-1" />
                    {cert}
                  </Badge>
                ))}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="shipping" className="space-y-4 mt-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Truck className="h-5 w-5 text-primary mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-sm mb-1">Lead Time</p>
                  <p className="text-sm text-muted-foreground">{product.shipping.leadTime}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Package className="h-5 w-5 text-primary mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-sm mb-1">Shipping Methods</p>
                  <p className="text-sm text-muted-foreground">{product.shipping.methods}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-sm mb-1">Shipping Port</p>
                  <p className="text-sm text-muted-foreground">{product.shipping.port}</p>
                </div>
              </div>
            </div>

            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <p className="text-sm font-semibold mb-2">💡 Shipping Tip</p>
                <p className="text-xs text-muted-foreground">
                  Larger orders qualify for discounted shipping rates. Contact the supplier for a customized freight quote.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="supplier" className="space-y-4 mt-4">
            <div>
              <h3 className="font-semibold mb-3">About Supplier</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {product.supplier.name} is a leading manufacturer specializing in consumer electronics and audio equipment. 
                With over 10 years of experience and state-of-the-art production facilities, we deliver high-quality products to customers worldwide.
              </p>
              <Button className="w-full" onClick={() => console.log('View full supplier profile')}>
                View Full Supplier Profile
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Related Products</h3>
          <div className="grid grid-cols-2 gap-3">
            {relatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onClick={() => console.log('Product clicked:', product.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t p-4">
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              console.log('Contact supplier');
              setLocation('/messages');
            }}
            data-testid="button-contact-supplier"
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            Contact Supplier
          </Button>
          <Button
            className="flex-1"
            onClick={() => console.log('Send inquiry with quantity:', quantity)}
            data-testid="button-send-inquiry"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Send Inquiry
          </Button>
        </div>
      </div>
    </div>
  );
}
