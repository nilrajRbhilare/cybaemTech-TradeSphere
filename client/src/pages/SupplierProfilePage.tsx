import { ArrowLeft, MapPin, Star, Users, Package, Clock, CheckCircle, MessageSquare, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import VerifiedBadge from "@/components/VerifiedBadge";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { getSupplierById, products } from "@shared/data";

export default function SupplierProfilePage() {
  const params = useParams();
  const supplierId = params.id || "1";
  const [, setLocation] = useLocation();
  const [showDialog, setShowDialog] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    productInterest: '',
    quantity: '',
    message: '',
  });

  const supplier = getSupplierById(supplierId);
  const supplierProducts = products.filter(p => p.supplier.id === supplierId).slice(0, 4);

  if (!supplier) {
    return <div>Supplier not found</div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setShowDialog(true);
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      productInterest: '',
      quantity: '',
      message: '',
    });
  };

  const initials = supplier.name.split(' ').map(n => n[0]).join('').slice(0, 2);

  return (
    <div className="min-h-screen bg-background pb-20" data-testid="page-supplier-profile">
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="flex items-center gap-3 p-4">
          <Button variant="ghost" size="icon" onClick={() => window.history.back()} data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Supplier Profile</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Supplier Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-4 mb-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-bold mb-2">{supplier.name}</h2>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                  <MapPin className="h-4 w-4" />
                  <span>{supplier.location}</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {supplier.verified && <VerifiedBadge type="verified" />}
                  {supplier.gold && <VerifiedBadge type="gold" />}
                  {supplier.premium && <VerifiedBadge type="premium" />}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Star className="h-4 w-4 text-success" />
                  <span className="text-lg font-bold">{supplier.responseRate}%</span>
                </div>
                <p className="text-xs text-muted-foreground">Response Rate</p>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="text-lg font-bold">{supplier.responseTime}</span>
                </div>
                <p className="text-xs text-muted-foreground">Response Time</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1" onClick={() => setLocation('/messages')} data-testid="button-message-supplier">
                <MessageSquare className="h-4 w-4 mr-2" />
                Message Supplier
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Company Info */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Company Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Business Type</span>
                <span className="text-sm font-medium">{supplier.businessType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Established</span>
                <span className="text-sm font-medium">{supplier.established}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Employees</span>
                <span className="text-sm font-medium">{supplier.employees}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Products</span>
                <span className="text-sm font-medium">{supplier.products}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* About */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">About Us</h3>
            <p className="text-sm text-muted-foreground">{supplier.description}</p>
          </CardContent>
        </Card>

        {/* Main Products */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Main Products</h3>
            <div className="flex gap-2 flex-wrap">
              {supplier.mainProducts.map((product, idx) => (
                <Badge key={idx} variant="outline" className="bg-card">
                  {product}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Certifications */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Certifications</h3>
            <div className="flex gap-2 flex-wrap">
              {supplier.certifications.map((cert, idx) => (
                <Badge key={idx} variant="outline" className="bg-card">
                  <Shield className="h-3 w-3 mr-1" />
                  {cert}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact Form */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-4">Contact Supplier</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  data-testid="input-name"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  data-testid="input-email"
                />
              </div>
              <div>
                <Input
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  data-testid="input-company"
                />
              </div>
              <div>
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  data-testid="input-phone"
                />
              </div>
              <div>
                <Input
                  placeholder="Product of Interest"
                  value={formData.productInterest}
                  onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                  data-testid="input-product"
                />
              </div>
              <div>
                <Input
                  placeholder="Estimated Quantity"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  data-testid="input-quantity"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message *"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={4}
                  data-testid="input-message"
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-submit-contact">
                Send Inquiry
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Supplier Products */}
        {supplierProducts.length > 0 && (
          <div>
            <h3 className="font-semibold text-lg mb-4">Products from this Supplier</h3>
            <div className="grid grid-cols-2 gap-3">
              {supplierProducts.map((product) => (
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
          </div>
        )}
      </div>

      {/* Success Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent data-testid="dialog-success">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </div>
            <DialogTitle className="text-center">Inquiry Sent Successfully!</DialogTitle>
            <DialogDescription className="text-center">
              Your inquiry has been sent to {supplier.name}. The supplier will contact you within {supplier.responseTime}.
            </DialogDescription>
          </DialogHeader>
          <Button onClick={() => setShowDialog(false)} className="w-full" data-testid="button-close-dialog">
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
