import PromoBanner from '../PromoBanner';
import banner1 from '@assets/generated_images/Industrial_warehouse_banner_image_536b3d59.png';
import banner2 from '@assets/generated_images/Electronics_manufacturing_facility_banner_7effa499.png';

export default function PromoBannerExample() {
  const banners = [
    {
      id: '1',
      image: banner1,
      title: 'Global Trade Solutions',
      subtitle: 'Connect with verified suppliers worldwide',
      cta: 'Explore Now',
    },
    {
      id: '2',
      image: banner2,
      title: 'Electronics & Tech',
      subtitle: 'Latest innovations in manufacturing',
      cta: 'View Products',
    },
  ];

  return <PromoBanner banners={banners} onBannerClick={(b) => console.log('Banner clicked:', b.title)} />;
}
