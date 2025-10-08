import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  cta: string;
}

interface PromoBannerProps {
  banners: Banner[];
  onBannerClick?: (banner: Banner) => void;
}

export default function PromoBanner({ banners, onBannerClick }: PromoBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [banners.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  if (!banners.length) return null;

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden group" data-testid="promo-banner">
      <div
        className="flex transition-transform duration-500 ease-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="min-w-full h-full relative cursor-pointer"
            onClick={() => onBannerClick?.(banner)}
            data-testid={`banner-${banner.id}`}
          >
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold mb-2">{banner.title}</h3>
              <p className="text-white/90 text-sm mb-4">{banner.subtitle}</p>
              <Button variant="outline" className="w-fit bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20">
                {banner.cta}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/20 backdrop-blur-sm text-white hover:bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={goToPrevious}
        data-testid="button-banner-prev"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/20 backdrop-blur-sm text-white hover:bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={goToNext}
        data-testid="button-banner-next"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? "bg-white w-6" : "bg-white/50"
            }`}
            onClick={() => setCurrentIndex(index)}
            data-testid={`banner-dot-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
